// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Vida contemporânea", sub: "a vida cotidiana e a comparação entre comunidades",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "Um dia, duas comunidades",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Ler nas entrelinhas", sub: "um texto literário: o que ele mostra, mas nunca diz",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Ouça a história", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>frase ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "O que o conto sugere",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Tirar conclusões de duas fontes", sub: "um gráfico, um relato e o que decorre dos dois",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "A tendência através das barras",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Orientações", sub: "um conjunto de instruções, ouvido: o que fazer e por quê",
    body: `
      <p class="lede">A Orientação Instrutiva é um tipo de tarefa de compreensão oral: uma gravação que diz como fazer algo. As questões perguntam o que fazer, em que ordem e o motivo de um passo.</p>
      <p>A mensagem de um organizador de corrida para uma corrida recreativa em Dacar (escrita para o Atlas; uma voz senegalesa):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "Ouça o guia", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>Os passos são <b>ordens</b> na forma ${fr('vous')}, que é simplesmente o presente sem o sujeito: ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}. Um verbo reflexivo mantém o pronome depois do verbo, ligado por hífen (${fr("inscrivez-vous, arrêtez-vous")}); na negativa, o pronome volta para a frente (${fr("ne vous arrêtez pas")}). Ouça as palavras que ordenam os passos: ${fr("d’abord, avant de, ensuite, enfin, si…")}.</p>
      <p>O passo em vermelho exige uma inferência. ${fr(M.STEPS[M.STEP_INFER].fr)} não dá motivo; você o fornece: tênis novos podem causar bolhas, então corra com tênis que você já amaciou. Uma questão como ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} espera exatamente esse passo, da instrução ao seu propósito.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5 passos, um para ler nas entrelinhas",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Dúvida e certeza", sub: "o gatilho escolhe o modo",
    body: `
      <p class="lede">A mesma oração muda de modo com o verbo que vem antes dela. A certeza mantém o indicativo; a dúvida e a negação pedem o subjuntivo.</p>
      <p>Cada alavanca da figura é um gatilho; ao ser acionada, o verbo da oração vira:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} este horário é/seja razoável</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjuntivo</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>Indicativo</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>A armadilha é a negativa: ${fr("je crois qu’il est")} mas ${fr("je ne crois pas qu’il soit")}. Pergunte se quem fala apresenta a oração como verdadeira. Se sim, indicativo; se ela é posta em dúvida, negada ou apenas possível, subjuntivo.</p>
      <p>Dois pares enganam até bons alunos: ${fr("il est possible que")} leva o subjuntivo, mas ${fr("il est probable que")} o indicativo; e ${fr("espérer que")}, embora soe como um desejo, leva o indicativo (${fr("j’espère qu’il viendra")}).</p>
      <p>As tarefas de opinião exigem isso o tempo todo: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Uma alavanca vira a oração",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Sentimentos sobre os outros", sub: "que + subjuntivo, ou de + infinitivo",
    body: `
      <p class="lede">Quando você reage ao que outra pessoa faz, a oração leva o subjuntivo. Quando reage ao que você mesmo faz, use ${fr('de')} + o infinitivo.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dois sujeitos: ${fr('je')} sente e ${fr('tu')} vêm: ${fr('que')} + subjuntivo (vermelho).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Um só sujeito: ${fr('de')} + infinitivo (azul).</li>
      </ul>
      <p>Gatilhos de emoção e de julgamento:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>O subjuntivo presente se forma a partir da forma ${fr('ils')} do presente: tire ${fr('-ent')} e acrescente ${M.SUBJ_END.map(fr).join(', ')}. ${fr("Ils finissent → que je finisse")}; ${fr("ils viennent → que tu viennes")} (mas ${fr("que nous venions")}, da forma ${fr('nous')}). Alguns verbos são irregulares: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>Depois de ${fr("avoir peur que")}, o francês cuidadoso muitas vezes acrescenta um ${fr('ne')} que não nega, o <i>ne explétif</i>: ${fr("J’ai peur qu’il ne pleuve")} significa “receio que vá chover”. Você vai lê-lo; não precisa usá-lo.</p>
      <p>Nas Perguntas e Respostas do Projeto, reagir com ${fr("J’ai été surpris que…")} ou ${fr("C’est dommage que…")} mostra a variedade de estruturas que a linha de controle da língua recompensa.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dois sujeitos ou um",
  },
  {
    kicker: '5.6 · future and conditional', title: "Planos e hipóteses", sub: "o que vai acontecer e o que aconteceria",
    body: `
      <p class="lede">O futuro coloca um plano na linha do tempo; o condicional faz uma possibilidade flutuar acima dela.</p>
      <p>Na figura, 2 planos pousam na faixa (azul) e uma hipótese paira sobre ela (vermelho):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Os dois se formam sobre o infinitivo (um verbo em <i>-re</i> perde o <i>e</i>: ${fr("prendre → je prendrai")}). O futuro leva as terminações de ${fr('avoir')}; o condicional leva as terminações do imperfeito:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>Os radicais irregulares são compartilhados pelos dois: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr("j’aurai, j’aurais")}).</p>
      <p>Duas regras que o inglês não tem. Depois de ${fr('si')}, nunca o futuro nem o condicional: ${fr(M.PLANS[2].fr)} (${fr('si')} + imperfeito, depois o condicional). Depois de ${fr('quand')} para o futuro, o francês usa o futuro onde o inglês usa o presente: ${fr("Quand j’arriverai, je t’appellerai")} (Quando eu chegar, ligo para você).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Planos na linha, um desejo acima dela",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "Quanto tempo e há quanto tempo", sub: "3 maneiras de medir o tempo",
    body: `
      <p class="lede">O inglês diz <i>for</i> em duas situações diferentes; o francês as separa e acrescenta uma terceira palavra para <i>ago</i>.</p>
      <p>A figura coloca uma vida numa faixa de anos, com o agora à direita:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")} (azul) mede um trecho que acabou, com o passé composé: os anos em Dacar terminaram.</li>
        <li>${fr("Il y a")} (marco azul) situa um momento no passado: <i>há</i>.</li>
        <li>${fr("Depuis")} (vermelho) mede um trecho que ainda corre, e por isso leva o <b>presente</b>: ${fr("J’habite à Lyon depuis trois ans")}, onde o inglês diz “I have lived”. Dizer ${fr("j’ai habité… depuis")} é o erro clássico.</li>
      </ul>
      <p>A mesma ideia tem outras 2 formas que você ouvirá: ${fr("Ça fait trois ans que j’habite à Lyon")} e ${fr("Il y a trois ans que j’habite à Lyon")} (ambas com o presente). ${fr("Depuis")} também responde a ${fr("depuis quand ?")} com um ponto de partida: ${fr("depuis 2023, depuis septembre")}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "Ouça: 3 maneiras de medir o tempo")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "Acabado, há, ainda em curso",
  },
  {
    kicker: '5.8 · register', title: "Registrador", sub: "quão perto você fica da pessoa a quem se dirige",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Perto para um amigo, longe para um entrevistador",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Corrigir um deslize em voz alta", sub: "monitoramento, correção e preenchedores naturais",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Ouça: um deslize e sua correção")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Um deslize, notado e corrigido",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Citar fontes quando você fala", sub: "dizer de onde vem cada ideia",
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
    fig: "Cada fonte ligada a quem fala",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Fazer uma comparação cultural", sub: "duas comunidades, linha por linha",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "França", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Duas colunas, ligadas linha por linha",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "As Perguntas e Respostas do Projeto, em detalhe", sub: "4 perguntas, 40 segundos cada, 9 pontos",
    body: `
      <p class="lede">Depois da sua apresentação, um interlocutor gravado faz ${M.QA.qs.length} perguntas que você não viu. Você ouve cada uma ${M.QA.plays} vezes e depois responde por ${M.QA.seconds} segundos. Vale 15% da prova e ${M.QA.points} pontos.</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>As 4 linhas das diretrizes de correção:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Uma forma para toda resposta, cerca de 4 frases em ${M.QA.seconds} segundos: ${M.QA.shape.join(' → ')}. Responda à pergunta na primeira frase; dê um motivo; um exemplo da sua pesquisa (cite-o); conecte de volta, de preferência a uma perspectiva ou à sua própria comunidade.</p>
      <p>A pergunta 3 acima pede a comparação de forma direta; a rubrica a exige em pelo menos uma resposta, então, se nenhuma pergunta a pedir, traga-a você mesmo. A pergunta 4 (${fr("sera-t-elle toujours… ?")}) convida ao futuro; um “e se” convida a ${fr('si')} + imperfeito e ao condicional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Uma pergunta, depois 40 segundos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "Um dia típico em Paris: café da manhã, almoço por volta do meio-dia e meia, um lanche da tarde para as crianças, jantar por volta das 8. Os horários variam conforme a família.", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Um dia típico numa cidade dos EUA, para comparar.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Um conto escrito para o Atlas, ambientado em Dacar. Ele nunca diz que Awa está partindo para sempre nem que alguém está triste: mostra as duas coisas.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "a inferência e suas pistas" : p.clue > 0.5 && p.back < 0.5 ? "a linha que a sugere" : "ainda nada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "A conclusão que o gráfico sustenta: a participação cai com a idade. O relato fornece a causa.", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "O relato em áudio: uma repórter e uma estudante da cidade de Quebec (escrito para o Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Um guia de corrida em 5 passos, cada um uma ordem. O vermelho deixa o motivo para você inferir.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["passos fora", `${n} of ${M.STEPS.length}`], ['inferred', "amacie os tênis novos antes"]]; } },
  levers: { text: "Gatilhos. Acionados para a certeza, a oração fica no indicativo; para a dúvida ou a negação, leva o subjuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "A oração: as mesmas palavras todas as vezes, só o verbo muda de modo.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dois sujeitos: uma pessoa sente, outra age. Que + subjuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Um só sujeito: a mesma pessoa sente e age. De + infinitivo.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "O tempo, de um pouco antes de agora até depois.", facts: () => [['future', "planos: vai"], ['conditional', "hipóteses: aconteceria"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Um plano, no futuro" : "Uma hipótese, no condicional, acima da linha porque pode não acontecer"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "Uma vida numa faixa de anos, com o agora à direita.", facts: () => [['from', `${-M.SPAN.from} anos atrás`], ['to', 'now']] },
  pendant: { text: "Pendant: um trecho que acabou, com o passé composé.", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: um momento no passado, há.", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: um trecho que ainda corre até agora, então o verbo está no presente.", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "Você e a pessoa a quem se dirige. A distância é o registro: perto com tu, mais longe com vous.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Uma frase falada: o deslize fica (foi dito) e a correção vem depois.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Suas fontes: um artigo, uma entrevista, um gráfico.", facts: () => [['sources', '3']] },
  speaker: { text: "Você, apresentando: cada ideia chega com o nome da sua fonte.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Uma citação dita em voz alta.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Uma comparação cultural: ${M.COMPARE.left} contra ${M.COMPARE.right}, ligadas linha por linha.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "O interlocutor (gravado) e você.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "As 4 perguntas, cada uma ouvida 2 vezes, nunca vistas antes.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Quarenta segundos para cada resposta: cerca de quatro frases.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};

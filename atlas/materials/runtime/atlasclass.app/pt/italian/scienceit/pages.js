// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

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
    kicker: "Capítulo 4", title: "Ciência e tecnologia", sub: "palavras em contexto, fontes conectadas e a redação",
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
    fig: "Três fontes sob uma posição",
  },
  {
    kicker: '4.1 · words in context', title: "Palavras pelo contexto", sub: "ler uma palavra desconhecida pelas vizinhas",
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
    fig: "As vizinhas dizem a palavra",
  },
  {
    kicker: '4.2 · word formation', title: "Desmontando palavras", sub: "prefixos, raízes e terminações",
    body: `
      <p class="lede">O italiano técnico é feito de partes que você aprende uma vez e lê em qualquer lugar.</p>
      <p>A figura divide três palavras, com os prefixos em vermelho e as raízes em azul:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>As partes que mais trabalham nas leituras desta unidade:</p>
      ${table(M.AFFIX, ['part', 'means', "por exemplo"])}
      <p>Uma palavra que você nunca viu, como ${it('riutilizzabile')}, se desmonta em ${it('ri-')} (de novo) + ${it('utilizz-')} (uso) + ${it('-abile')}: reaproveitável. O italiano também adora terminações que mudam o tamanho e o sentimento: ${it("il telefonino")} (um celular, literalmente um telefonezinho), ${it("il portone")} (o portão grande da frente), ${it("una casetta")}. Combine isso com as pistas de contexto da última página e a maioria das palavras novas se entrega.</p>
    `,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Prefixo, raiz, terminação",
  },
  {
    kicker: '4.3 · cognates', title: "Cognatos e falsos amigos", sub: "quando a parecida em inglês ajuda e quando mente",
    body: `
      <p class="lede">A ciência e a tecnologia estão cheias de cognatos, palavras italianas que parecem inglesas porque ambas vêm do latim ou do grego. A maioria ajuda; alguns enganam (${it("i falsi amici")}).</p>
      <p>Na figura, cada palavra italiana está ligada à sua parecida em inglês. Os cognatos verdadeiros ficam azuis; os falsos ficam vermelhos, com o que realmente significam:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["Italiano", "parece", 'means'])}
      <p>Falsos amigos que aparecem sempre:</p>
      ${table(M.FALSE)}
      <p>Na prova, um distrator costuma ser o falso amigo: uma alternativa que lê ${it('attuale')} como “actual” quando o texto quer dizer “atual”. Quando um cognato deixa a frase estranha, teste o outro significado.</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdadeiras e falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectando um artigo e um gráfico", sub: "o mesmo fato em palavras e em números",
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
    fig: "Uma frase ligada à sua barra",
  },
  {
    kicker: '4.5 · the interview', title: "Ouvindo uma entrevista", sub: "perguntas e respostas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Ouça a entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pergunta, resposta, pergunta, resposta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instruções e conselhos", sub: "ouvir passos, dar passos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "Ouça as instruções", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco passos, em ordem",
  },
  {
    kicker: '4.7 · the imperative', title: "Imperativo", sub: "tu e Lei, afirmativo e negativo",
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
    fig: "Quatro linhas de comandos",
  },
  {
    kicker: '4.8 · the subjunctive', title: "O subjuntivo depois de recomendações", sub: "um gatilho vira a oração",
    body: `
      <p class="lede">Alguns verbos e expressões acionam um interruptor: o verbo da oração que vem depois deles passa para o subjuntivo (${it("il congiuntivo")}).</p>
      <p>A figura tem quatro alavancas. Três são acionadas, e o verbo da oração muda de ${it(M.CLAUSE.ind)} para ${it(M.CLAUSE.subj)} (vermelho); a quarta fica desligada, e o verbo continua no indicativo (azul):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Os gatilhos</b> desta unidade: conselhos e pedidos (${it("consigliare, chiedere, suggerire che")}), desejos (${it("volere, sperare, preferire che")}) e julgamentos impessoais (${it("è importante, è necessario, è meglio, bisogna che")}).</li>
        <li><b>Dois sujeitos.</b> O interruptor só funciona quando a oração tem um sujeito novo: ${it("Voglio che tu spenga il cellulare")}, mas ${it("Voglio spegnere il cellulare")}.</li>
        <li><b>Fatos ficam no indicativo</b>: ${it("so che")}, ${it("è vero che")}, ${it("è chiaro che")}.</li>
        <li>As três formas do singular são iguais (${it("che io parli, che tu parli, che lui parli")}), por isso o italiano costuma manter o pronome sujeito: ${it("che tu")}.</li>
      </ul>
      <p>Como formar: pegue a forma io do presente, tire o <i>-o</i> e troque a vogal (os verbos em -are recebem <i>i</i>; os verbos em -ere e -ire recebem <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io, presente", 'congiuntivo'])}
      <p>Irregulares: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</p>
    `,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Acione o interruptor, mude o modo",
  },
  {
    kicker: '4.9 · si', title: "Si: ninguém em particular", sub: "o si impessoal e o si passivante",
    body: `
      <p class="lede">O italiano científico e técnico muitas vezes deixa de dizer quem faz a ação. ${it("Si")} é o jeito de fazer isso.</p>
      <p>Com um substantivo, o verbo concorda com ele, como faz ${it('piacere')}. Na figura, o substantivo (azul) vai para o plural e o verbo (vermelho) o acompanha: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Si passivante</b> (${it("si passivante")}): ${it("si + verbo + substantivo")}, com o verbo no singular ou no plural para concordar: ${it("si cercano volontari")}. Os anúncios o reduzem a uma palavra: ${it("Vendesi")}, ${it("Affittasi")}, ${it("Cercasi")}.</li>
        <li><b>Si impessoal</b>: sem substantivo, com o verbo no singular: ${it("si lavora molto")}, ${it("si dice che…")} (diz-se que…).</li>
      </ul>
      <p>Dica de leitura: num artigo, ${it("si è scoperto")}, ${it("si prevede")}, ${it("si stima")} informam o que foi descoberto, esperado ou estimado sem dizer por quem. Uma pergunta sobre quem fez algo pode não ter resposta no texto, e a alternativa certa diz isso.</p>
    `,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "O verbo vem depois do substantivo",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usando as três fontes", sub: "evidências, citadas, a favor da sua posição",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Ouça a Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Toda fonte ligada a uma afirmação",
  },
  {
    kicker: '4.11 · organization', title: "Organizar o ensaio", sub: "cinco parágrafos, uma posição",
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
    fig: "O ensaio, parágrafo por parágrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectando ideias", sub: "transições que dizem ao leitor o que vem a seguir",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Um conector, quatro direções",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Como o ensaio é avaliado", sub: "cinco linhas, dez pontos",
    body: `
      <p class="lede">Questão 3 da Seção I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} da prova, avaliada em cinco linhas, num total de ${M.ESSAY.points} pontos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "o que a nota máxima exige"])}
      <p>A figura preenche o quadro de uma redação de exemplo: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Ela assumiu uma posição clara, usou as três fontes e explicou suas teses, mas a organização e o controle da língua deixaram pontos pelo caminho.</p>
      <p>Como a tarefa funciona no dia da prova:</p>
      <ul>
        <li>Você lê o tema e as duas fontes impressas durante uma contagem regressiva de ${M.ESSAY.countdown} minutos antes de o áudio tocar (CED p. 100).</li>
        <li>A fonte em áudio toca ${M.ESSAY.plays} vezes. Anote na primeira vez a ideia principal e, na segunda, os detalhes e os números.</li>
        <li>Uma posição matizada (${it('dipende…')}) ainda ganha o ponto de posição se responder ao tema; uma redação em inglês não ganha nada.</li>
        <li>A Linha B conta as fontes usadas para sustentar a posição, então uma fonte que você só resume ajuda menos do que uma com a qual você argumenta.</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "A rubrica, preenchida linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "As três fontes de uma Redação Argumentativa: um relatório em áudio ouvido duas vezes, um artigo e um gráfico. Linha B: duas fontes valem 1 ponto, as três valem 2.", facts: s => [["ligada a uma afirmação", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "A posição: uma resposta clara ao tema, sustentada por afirmações (Linha A, 1 ponto).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Uma frase com uma palavra desconhecida. As vizinhas são as pistas: o tema, a gramática, a palavra de causa.", facts: () => [["em inglês", M.CONTEXT.en]] },
  unknown: { text: "A palavra desconhecida: irrigano, de irrigare, regar ou irrigar.", facts: () => [["lida a partir de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Palavras italianas ligadas às suas parecidas em inglês. Os cognatos verdadeiros (azul) significam o mesmo; os falsos amigos (vermelho) não.", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Um artigo escrito para o Atlas; a escola é hipotética. A frase 2 é a que o gráfico mede.", facts: () => [["frase ligada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Uma pesquisa (hipotética): ${M.SURVEY.place}. Mais de uma resposta era permitida.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "A ligação: o “quasi otto su dieci” do artigo é a primeira barra do gráfico.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Um apresentador de rádio e uma engenheira, escritos para o Atlas, em vozes do italiano suíço.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "As falas da entrevista, em ordem: perguntas em azul, respostas em papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instruções como comandos, em ordem. O comando negativo com tu (vermelho) é non + o infinitivo.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Imperativo: o tu afirmativo é próximo do presente; o tu negativo é non + infinitivo; o Lei usa o presente do subjuntivo.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Gatilhos: conselhos, desejos e julgamentos põem a oração seguinte no subjuntivo; afirmações de fato não.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "A oração depois do gatilho. O verbo muda de modo; o resto fica igual.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "O si passivante: o verbo concorda com o substantivo que vem depois.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Uma redação em cinco parágrafos: introdução com a posição, três parágrafos de desenvolvimento com fontes, conclusão.", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "Um conector diz ao leitor o que a frase seguinte vai fazer: acrescentar, contrastar, concluir, ilustrar.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `A rubrica da Redação Argumentativa: linhas A a E, ${M.ESSAY.points} pontos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};

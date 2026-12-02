// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', "Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché."],
  ['B', "Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille."],
  ['A', "Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide."],
];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Ciência e tecnologia", sub: "palavras em contexto, fontes conectadas e a redação",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Três fontes sob uma posição",
  },
  {
    kicker: '4.1 · words in context', title: "Palavras pelo contexto", sub: "ler uma palavra desconhecida pelas vizinhas",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr("la houle")} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr("la houle")} has an article, so it is a noun, and ${fr("dépasse trois mètres")} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr("parce que")}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr("les vagues")}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr("Que signifie le mot « houle » dans le contexte de l’article ?")} or ${fr("Que veut dire l’expression « … » ?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "As vizinhas dizem a palavra",
  },
  {
    kicker: '4.2 · word formation', title: "Desmontando palavras", sub: "prefixos, raízes e terminações",
    body: `
      <p class="lede">O francês técnico é feito de peças que você aprende uma vez e lê em qualquer lugar.</p>
      <p>A figura divide três palavras, com os prefixos em vermelho e as raízes em azul:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>As peças que mais trabalham nas leituras desta unidade:</p>
      ${table(M.AFFIX, ['part', 'means', "por exemplo"])}
      <p>Duas observações. A terminação de advérbio ${fr('-ment')} vai no adjetivo feminino (${fr('lente')} → ${fr('lentement')}), mas ${fr('-ment')} no radical de um verbo forma um substantivo (${fr('développer')} → ${fr("le développement")}). E uma palavra que você nunca viu, como ${fr('réutilisable')}, se desmonta em ${fr('ré-')} (de novo) + ${fr('utilis-')} (uso) + ${fr('-able')}: reutilizável. Com as pistas de contexto da última página, a maioria das palavras novas se entrega.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Prefixo, raiz, terminação",
  },
  {
    kicker: '4.3 · cognates', title: "Cognatos e faux amis", sub: "quando a parecida em inglês ajuda e quando mente",
    body: `
      <p class="lede">O francês e o inglês compartilham milhares de palavras, a maioria vinda do latim e do francês falado na Inglaterra depois de 1066. A maioria dos cognatos ajuda; os ${fr("faux amis")} (falsos amigos) enganam.</p>
      <p>Na figura, cada palavra francesa é ligada à sua parecida em inglês. Os cognatos verdadeiros ficam azuis; os falsos ficam vermelhos, com o que realmente significam:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["Francesa", "parece", 'means'])}
      <p>Faux amis que aparecem sem parar:</p>
      ${table(M.FALSE)}
      <p>No exame, um distrator costuma ser o falso amigo: uma alternativa que lê ${fr('actuellement')} como “actually” (na verdade) quando o texto quer dizer “no momento”. Quando um cognato deixa a frase estranha, teste o outro sentido.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdadeiras e falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectando um artigo e um gráfico", sub: "o mesmo fato em palavras e em números",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr("plus de deux clients sur trois")} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr("Selon l’infographie, …")} reads one number; ${fr("D’après l’article et l’infographie, …")} needs both.</li>
        <li>The article rounds and paraphrases (${fr("plus de deux sur trois")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr("certains clients âgés")} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr("la moitié")} (half), ${fr("un tiers")} (a third), ${fr("un quart")} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Uma frase ligada à sua barra",
  },
  {
    kicker: '4.5 · the interview', title: "Ouvindo uma entrevista", sub: "perguntas e respostas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Ouça a entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pergunta, resposta, pergunta, resposta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instruções e conselhos", sub: "ouvir passos, dar passos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "Ouça as instruções", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco passos, em ordem",
  },
  {
    kicker: '4.7 · the imperative', title: "O imperativo", sub: "tu, nous e vous, afirmativo e negativo",
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr("choisis, choisissons, choisissez")}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr("tu fermes")} → ${fr("Ferme !")}; ${fr("tu vas")} → ${fr("Va !")} The s comes back before ${fr('y')} and ${fr('en')}: ${fr("Vas-y !")}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr("Veuillez")} + infinitive is the formal “please” of written instructions: ${fr("Veuillez éteindre votre téléphone.")}</li>
        <li><b>The negative</b> wraps the same form in ${fr("ne … pas")}: ${fr("Ne fermez pas")}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr("Ne l’éteins pas")}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr("Ne pas fumer.")}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Quatro linhas de comandos",
  },
  {
    kicker: '4.8 · the subjunctive', title: "O subjuntivo depois de il faut que", sub: "um gatilho vira a oração",
    body: `
      <p class="lede">Alguns verbos e expressões acionam um interruptor: o verbo da oração que vem depois deles vai para o subjuntivo.</p>
      <p>A figura tem quatro alavancas. Três são acionadas, e o verbo da oração muda de ${fr(M.CLAUSE.ind)} para ${fr(M.CLAUSE.subj)} (vermelho); a quarta fica desligada, e o verbo continua no indicativo (azul):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Os gatilhos</b> desta unidade: necessidade (${fr("il faut que, il est nécessaire que")}), recomendações e pedidos (${fr("recommander, conseiller, demander que")}), desejos (${fr("vouloir, souhaiter, préférer que")}) e julgamentos (${fr("il est important, il vaut mieux que")}).</li>
        <li><b>Dois sujeitos.</b> O interruptor só funciona quando a oração tem um novo sujeito: ${fr("Je veux que tu éteignes ton portable")} mas ${fr("Je veux éteindre mon portable")}.</li>
        <li><b>Fatos continuam no indicativo</b>: ${fr("il est vrai que")}, ${fr("je sais que")}. O mesmo vale para ${fr("espérer que")}: ${fr("J’espère que tu viens")}, uma armadilha para quem sabe espanhol.</li>
      </ul>
      <p>Para formá-lo, pegue a forma ${fr('ils')} do presente, tire o <i>-ent</i> e acrescente ${fr("-e, -es, -e, -ions, -iez, -ent")}. O quadro ao lado das alavancas faz isso com ${fr('éteindre')}, uma pessoa por vez: o radical ${fr('éteign-')} aparece em todas as pessoas, enquanto em um verbo em -er só ${fr('nous')} e ${fr('vous')} soam diferentes (${fr("que nous parlions")}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, presente", 'subjunctive'])}
      <p>Sete irregulares para saber de cor: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Acione o interruptor, mude o modo",
  },
  {
    kicker: '4.9 · on and the passive', title: "On e a passiva pronominal", sub: "ninguém em particular",
    body: `
      <p class="lede">O francês científico e técnico muitas vezes deixa de dizer quem faz a ação. ${fr("On")} e a passiva pronominal são o jeito de fazer isso.</p>
      <p>Com ${fr('se')}, o verbo concorda com o substantivo que o segue. Na figura, o substantivo (azul) vai para o plural e o verbo (vermelho) o acompanha: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + a terceira pessoa do singular: as pessoas em geral, alguém ou (na fala) nós: ${fr("on dit que…")} (dizem que…), ${fr("on a découvert…")}.</li>
        <li><b>A passiva pronominal</b>: ${fr('se')} + verbo, para o modo como as coisas costumam ser feitas: ${fr("ça ne se fait pas")} (isso não se faz), ${fr("ce mot s’écrit avec deux l")}.</li>
        <li><b>A passiva com être</b> + particípio passado, que concorda: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>Dica de leitura: em um artigo, ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")} relatam o que foi encontrado ou acreditado sem dizer quem. Uma pergunta sobre quem fez pode não ter resposta no texto, e a alternativa certa diz isso.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "O verbo vem depois do substantivo",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usando as três fontes", sub: "evidências, citadas, a favor da sua posição",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "Ouça a Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Toda fonte ligada a uma afirmação",
  },
  {
    kicker: '4.11 · organization', title: "Organizar o ensaio", sub: "cinco parágrafos, uma posição",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr("par conséquent")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "O ensaio, parágrafo por parágrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectando ideias", sub: "transições que dizem ao leitor o que vem a seguir",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Um conector, quatro direções",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Como o ensaio é avaliado", sub: "cinco linhas, dez pontos",
    body: `
      <p class="lede">Questão 3 da Seção I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} do exame, avaliada em cinco linhas, num total de ${M.ESSAY.points} pontos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "o que a nota máxima exige"])}
      <p>A figura preenche o quadro de uma redação de exemplo: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Ela tomou uma posição clara, usou as três fontes e explicou suas afirmações, mas a organização e o domínio da língua deixaram pontos pelo caminho.</p>
      <p>Como a tarefa funciona no dia do exame:</p>
      <ul>
        <li>O tema sempre começa do mesmo jeito: ${fr(M.ESSAY.stem)} As fontes são identificadas como ${fr("Source 1 : audio")}, ${fr("Source 2 : article")} e ${fr("Source 3 : infographie")}.</li>
        <li>Você lê o tema e as duas fontes impressas durante uma contagem regressiva de ${M.ESSAY.countdown} minutos antes de o áudio tocar.</li>
        <li>A fonte em áudio toca ${M.ESSAY.plays} vezes. Faça anotações na primeira vez sobre o ponto principal, e na segunda sobre os detalhes e os números.</li>
        <li>As notas do CED para a Linha A: uma posição matizada (‘Depende…’) ainda vale o ponto se responder ao tema; uma redação em inglês não vale nada.</li>
        <li>A Linha C premia explicar como a evidência sustenta uma afirmação; uma redação que só resume as fontes fica em 1 ponto.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "A rubrica, preenchida linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "As três fontes de uma Redação Argumentativa: um relatório em áudio ouvido duas vezes, um artigo e uma infográfico. Linha B: duas fontes podem render 1 ponto, as três rendem 2.", facts: s => [["ligada a uma afirmação", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "A posição: uma resposta clara ao tema, sustentada por afirmações (Linha A, 1 ponto).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Uma frase com uma palavra desconhecida. As vizinhas são as pistas: o tema, a gramática, a medida.", facts: () => [["em inglês", M.CONTEXT.en]] },
  unknown: { text: `A palavra desconhecida: la houle, ${M.CONTEXT.gloss}.`, facts: () => [["lida a partir de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Palavras francesas ligadas às suas parecidas em inglês. Os cognatos verdadeiros (azul) significam o mesmo; os faux amis (vermelho), não.", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Um artigo escrito para o Atlas; o vendedor é hipotético. A frase 2 é a que o gráfico mede.", facts: () => [["frase ligada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Uma pesquisa (hipotética): ${M.SURVEY.place}. Mais de uma resposta era permitida.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `A conexão: o “plus de deux clients sur trois” do artigo é a primeira barra do gráfico, ${pct(M.CHART_KEY)}%.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "Uma apresentadora de rádio e uma engenheira, escrito para o Atlas, com vozes belgas.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "As falas da entrevista, em ordem: perguntas em azul, respostas em papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instruções como comandos com tu, em ordem. O comando negativo (vermelho) envolve a mesma forma em ne … jamais.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "O imperativo: as formas tu, nous e vous do presente sem o pronome; os verbos em -er perdem o s da forma tu.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Gatilhos: necessidade, recomendações e desejos põem a oração seguinte no subjuntivo; afirmações de fato, não.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "A oração depois do gatilho. O verbo muda de modo; o resto fica igual.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre no presente do indicativo e do subjuntivo. O radical do subjuntivo é o da forma ils (éteign-).", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "A passiva pronominal: o verbo concorda com o substantivo antes de se.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Uma redação em cinco parágrafos: introdução com a posição, três parágrafos de desenvolvimento com fontes, conclusão.", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "Um conector diz ao leitor o que a frase seguinte vai fazer: acrescentar, contrastar, concluir, ilustrar.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `A rubrica da Redação Argumentativa: linhas A a E, ${M.ESSAY.points} pontos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Famílias e comunidades", sub: "o mundo de língua italiana e como o curso funciona",
    body: `
      <p class="lede">O AP Italian é um curso de comunicação: entender o italiano que você lê e ouve, e se fazer entender, sobre vidas reais em lugares reais.</p>
      <p>O italiano é língua oficial de ${M.OFFICIAL.length} Estados: ${M.OFFICIAL.join(', ')}. Na Suíça é uma das quatro línguas nacionais, falada no Ticino e nos vales italianos dos Grisões. É também cooficial na Ístria, na Eslovênia e na Croácia, onde vive uma comunidade italiana histórica. E viajou: as famílias que deixaram a Itália entre as décadas de 1870 e 1970 o levaram à Argentina, ao Brasil, aos Estados Unidos, ao Canadá e à Austrália.</p>
      <p>A figura ilumina o mundo de língua italiana uma área de cada vez: ${M.AREAS.map(a => it(a.it)).join(', ')}, com ${M.MICRO.map(p => it(p.it)).join(' and ')} marcadas em azul. A própria Itália tem ${M.REGIONS_IT} regiões, e a diferença entre ${it("il Nord")} e ${it("il Sud")} (comida, sotaque, trabalho, até o ritmo do dia) é um tema a que as leituras sempre voltam.</p>
      <p>O College Board constrói o curso sobre três <b>modos de comunicação</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>As seis unidades são temas, não capítulos de gramática: ${M.UNITS.join(', ')}. A gramática é ensinada onde serve a uma tarefa. Cada capítulo aqui toma um tema, seus objetivos de aprendizagem, as leituras e os áudios dos seus tipos de tarefa e a gramática de que essas tarefas precisam.</p>
      <p>A Unidade 1 pergunta: ${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")} (O que faz uma família nas sociedades de língua italiana?) e ${it("Come vivono il mondo di oggi le famiglie e le comunità?")} (Como as famílias e as comunidades vivem o mundo de hoje?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Onde se fala italiano",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produtos, práticas, perspectivas", sub: "o que as pessoas fazem, o que praticam e por quê",
    body: `
      <p class="lede">Toda pergunta cultural do exame se resume a três palavras que o CED define com exatidão.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>A figura constrói um exemplo, ${it("il pranzo della domenica")}. O <b>produto</b> é a refeição e seus pratos (azul), na ordem que uma refeição italiana mantém:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>A <b>prática</b> é o encontro: filhos, netos e muitas vezes tias e primos à mesa dos avós, que ficam muito depois do café. Por baixo dos dois está a <b>perspectiva</b> (vermelho): ${M.PPP[2].eg}.</p>
      <p>A perspectiva é desenhada como o chão em que as outras duas se apoiam, porque é assim que as diretrizes de pontuação a usam. Na Apresentação do Projeto, uma nota máxima em compreensão cultural exige exemplos que expliquem como produtos ou práticas se relacionam com perspectivas. Nomear a lasanha rende pouco; explicar que o almoço dura a tarde toda porque o domingo pertence à família rende o ponto.</p>
      <p>Teste-se com qualquer exemplo: nomeie a coisa (produto), o hábito (prática) e a crença que os explica (perspectiva).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Uma prática apoiada numa perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Ler a ideia principal", sub: "um artigo: sobre o que é e por que foi escrito?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "A frase sobre a qual trata o artigo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalhes de apoio", sub: "achar o fato que a pergunta pede",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Os detalhes que a mostram",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "um folheto: para quem é e o que quer",
    body: `
      <p class="lede">Material Promocional é um dos quatro tipos de tarefa de leitura: um anúncio, um folheto, uma brochura, uma página da web que vende ou convida.</p>
      <p>Este folheto foi escrito para o Atlas (o evento é hipotético; San Salvario é um bairro real de Turim):</p>
      ${passage(M.FLYER.lines)}
      <p>Seu propósito (iluminado de vermelho) está na linha ${M.FLYER.purpose + 1}: ${it(M.FLYER.lines[M.FLYER.purpose])} Convida os vizinhos a levar um prato de família e comer juntos numa mesa longa na rua. Os comandos ${it('porta')} e ${it('siediti')} falam com o leitor por ${it('tu')}, como os anúncios italianos costumam fazer.</p>
      <p>Os textos promocionais comprimem detalhes em linhas curtas, e as questões vão atrás deles: quando (${it("domenica, dalle 12:30 alle 17:00")}), quanto custa (${it('gratuita')}, grátis), como participar (${it("prenotazione obbligatoria")}, inscrição obrigatória, até 10 de setembro), quantas vagas (${M.FLYER.seats}) e o que acontece se chover (${it("in caso di pioggia")}: o ginásio da escola). Uma questão pode pedir uma inferência: um prazo de inscrição e um número fixo de lugares dizem ambos “inscreva-se cedo”.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "O que o folheto quer",
  },
  {
    kicker: '1.5 · audio and chart', title: "Áudio e gráfico", sub: "um relato de rádio com uma pesquisa ao lado",
    body: `
      <p class="lede">Áudio e Gráfico é um tipo de tarefa de compreensão oral: você lê um gráfico, depois ouve uma fonte de áudio sobre o mesmo tema, e as questões perguntam sobre cada um e sobre os dois juntos.</p>
      <p>O gráfico (uma pesquisa hipotética com ${M.SURVEY.n} famílias de Bari com filhos menores de três anos; mais de uma resposta permitida):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Agora o relatório, com uma repórter e uma mãe (escrito para o Atlas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>Repare no que o áudio faz com o gráfico. Ele transforma ${M.SURVEY.rows[0][1]}% em palavras (${it("sei famiglie su dieci")}, seis famílias em cada dez) e destaca a barra baixa (vermelho na figura): ${it("meno di una famiglia su tre")} usa uma creche (${M.SURVEY.rows[M.CHART_KEY][1]}%). Depois a mãe dá as razões que o gráfico não pode dar: ${it("pochi posti e costa troppo")}, e a confiança em ${it("la nonna")}.</p>
      <p>Vocabulário de gráficos para saber de cor: ${it("la percentuale")}, ${it("la maggioranza")}, ${it("la metà")} (metade), ${it("un terzo")}, ${it('aumentare')} e ${it('diminuire')} (subir, cair). As questões que combinam fontes (${it("Secondo il grafico e l’audio, …")}) querem o número do gráfico e a explicação da voz.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '1.6 · agreement and articles', title: "Concordância", sub: "gênero e número, a partir do substantivo",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "O substantivo muda; suas palavras o seguem",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere e avere", sub: "ser e ter, e onde eles trocam de lugar",
    body: `
      <p class="lede">${it("Essere")} (ser) e ${it('avere')} (ter) são os dois verbos mais usados em italiano, e ambos formam o passado. O quadro os conjuga no presente, uma pessoa de cada vez:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>Onde o inglês diz “to be”, o italiano muitas vezes diz “to have”:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Idade, fome, sede, frio, calor, medo, ter razão: ${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}.</li>
        <li>${it('È')} (é) leva acento; ${it('e')} (e) não. ${it("Ho, hai, ha, hanno")} mantêm um <i>h</i> mudo para não serem confundidos com ${it('o')} (ou), ${it('ai')} (ao), ${it('a')} (a) e ${it('anno')} (ano).</li>
        <li>${it("Lei")} com L maiúsculo é o “você” formal e leva o mesmo verbo que ${it('lui')} e ${it('lei')}: ${it("Lei è di Roma?")} (Você é de Roma?, dito a um adulto que você não conhece).</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere e avere, pessoa por pessoa",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nomear uma família", sub: "os parentes, e quando o possessivo perde o artigo",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “io” a cada parente",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Dizer o que você gosta e pensa", sub: "piacere, e os verbos como ele",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "Ouça: uma opinião com contraste")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "O verbo acompanha a coisa de que se gosta",
  },
  {
    kicker: '1.10 · circumlocution', title: "Quando você não tem a palavra", sub: "circunlocução e paráfrase",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Uma descrição onde estava a palavra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Acento tônico e consoantes duplas", sub: "onde a voz cai e por quanto tempo se sustenta",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Ouvir")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "Ouvir")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "A sílaba tônica, palavra por palavra",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "As Perguntas e Respostas do Projeto", sub: "quatro perguntas, cada uma ouvida duas vezes, 40 segundos cada",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
  {
    kicker: "Exame · múltipla escolha", title: "Como funciona a múltipla escolha", sub: "11 conjuntos de 5",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Uma fonte, cinco perguntas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A Itália e seus vizinhos em relevo de papel. O italiano é oficial na Itália, em San Marino, na Cidade do Vaticano e na Suíça, e cooficial na Ístria.", facts: () => [["oficial em", M.OFFICIAL.join(', ')], ["regiões da Itália", `${M.REGIONS_IT} (${M.SPECIAL} com estatuto especial)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "San Marino e a Cidade do Vaticano: dois Estados de língua italiana, cada um totalmente cercado pela Itália e pequeno demais para aparecer como peças.", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Um artigo escrito para o Atlas. A ideia principal é a frase 2, não a frase 1; as frases seguintes são detalhes que a mostram.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "a ideia principal e seus detalhes" : p.main > 0.5 && p.back < 0.5 ? "a ideia principal" : "ainda nada"]]; } },
  flyer: { text: "Um folheto escrito para o Atlas: material promocional. A linha de propósito convida; as linhas pequenas trazem os detalhes que uma questão pede.", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita (grátis)"]] },
  chart: { text: `Uma pesquisa com ${M.SURVEY.n} famílias (hipotética): quem cuida das crianças pequenas enquanto os pais trabalham. Era permitida mais de uma resposta, então as barras somam mais de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "A linha que o relatório destaca: a creche (asilo nido), que menos de uma família em cada três usa.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte de áudio: uma repórter e uma mãe, escritos para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Uma frase em peças. O substantivo (azul) define gênero e número; o artigo e o adjetivo concordam nos dois, o verbo em número. Pinos: gênero e depois número; vermelho é feminino ou plural.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Essere e avere no presente. Avere também diz idade, fome, sede, frio, calor e ter razão, onde o inglês diz “to be”.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "Uma família em 3 gerações: os avós ao fundo, depois seus filhos, depois os netos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "A relação de “io” com um parente, com o possessivo e sem artigo: um substantivo de família no singular.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "Uma opinião com piacere. O que se gosta é o sujeito: o verbo concorda com ele (piace, piacciono), não com a pessoa que gosta.", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlóquio: a frase continua, com uma descrição onde estaria a palavra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `A palavra que o falante não tem (“${M.GAP.missing}”). Passar para o inglês perde o ponto; descrever a palavra o mantém.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. Pelo menos uma convida a uma comparação cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "A fonte de um conjunto: na parte de leitura, um texto (um artigo, um gráfico, um texto literário, um anúncio); na parte de compreensão oral, uma gravação.", facts: () => [["conjuntos no exame", `${M.EXAM.sets}`]] },
  five: { text: "Cinco questões por conjunto, todas em italiano, na ordem da fonte.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};

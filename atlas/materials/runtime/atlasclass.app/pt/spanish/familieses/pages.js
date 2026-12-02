// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Famílias e comunidades", sub: "o mundo hispânico e como o curso funciona",
    body: `
      <p class="lede">O AP Spanish é um curso de comunicação: entender o espanhol que você lê e ouve e se fazer entender, sobre vidas reais em lugares reais.</p>
      <p>O espanhol é língua oficial em ${M.COUNTRIES} países e em Porto Rico. A figura os ilumina uma região de cada vez: ${M.REGIONS.map(r => es(r.es)).join(', ')}. O curso pede que você conheça esses lugares como comunidades, não como uma lista: o que as pessoas fazem, o que praticam e por quê.</p>
      <p>O College Board constrói o curso sobre três <b>modos de comunicação</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>As seis unidades são temas, não capítulos de gramática: ${M.UNITS.join(', ')}. A gramática é ensinada onde serve a uma tarefa, e o CED diz com todas as letras que o curso ‘procura não dar ênfase excessiva à correção gramatical em detrimento da comunicação’. Cada capítulo aqui trata de um tema, seus objetivos de aprendizagem, as leituras e os áudios de seus tipos de tarefa e a gramática de que essas tarefas precisam.</p>
      <p>A Unidade 1 pergunta: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (O que forma uma família nas sociedades hispânicas?) e como as famílias e comunidades vivem o mundo de hoje.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Onde se fala espanhol",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produtos, práticas, perspectivas", sub: "o que as pessoas fazem, o que praticam e por quê",
    body: `
      <p class="lede">Toda pergunta cultural da prova se resume a três palavras que o CED define com exatidão.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>A figura constrói um exemplo. O <b>produto</b> é a longa refeição de domingo e seus pratos (azul). A <b>prática</b> é ${es("la sobremesa")}: a família fica à mesa conversando muito depois de os pratos esvaziarem. Por baixo dos dois está a <b>perspectiva</b> (vermelho): ${M.PPP[2].eg}.</p>
      <p>A perspectiva é desenhada como o chão sobre o qual os outros dois se apoiam, porque é assim que os critérios de avaliação a usam. Na Apresentação do Projeto, uma nota máxima em compreensão cultural exige exemplos que ‘expliquem como produtos ou práticas culturais específicos’ se relacionam com perspectivas. Descrever a paella rende pouco; explicar que a refeição dura quatro horas porque o tempo juntos é valorizado rende o ponto.</p>
      <p>Teste-se com qualquer exemplo: nomeie a coisa (produto), o hábito (prática) e a crença que explica os dois (perspectiva). Se você só consegue nomear os dois primeiros, descreveu, não explicou.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Uma prática apoiada numa perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Ler a ideia principal", sub: "um artigo: sobre o que é e por que foi escrito?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "A frase sobre a qual trata o artigo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalhes de apoio", sub: "achar o fato que a pergunta pede",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Os detalhes que a mostram",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "um folheto: para quem é e o que quer",
    body: `
      <p class="lede">Material Promocional é um dos quatro tipos de tarefa de leitura: um anúncio, um folheto, uma brochura, uma página da web que vende ou convida.</p>
      <p>Este folheto foi escrito para o Atlas (o centro comunitário é hipotético):</p>
      ${passage(M.FLYER.lines)}
      <p>A sua finalidade (iluminada em vermelho) está na linha ${M.FLYER.purpose + 1}: ${es(M.FLYER.lines[M.FLYER.purpose])} Convida avós e netos a cozinhar receitas de família juntos. O imperativo ${es("¡Que te enseñe la receta!")} (Peça que ela lhe ensine a receita!) fala direto com o neto.</p>
      <p>Os textos promocionais condensam detalhes em linhas curtas, e as perguntas vêm depois deles: quando (${es("los sábados de 10:00 a 12:00")}), quanto (${es('gratis')}), como se inscrever (${es("en la recepción o por teléfono")}) e quantas vagas (${M.FLYER.pairs} duplas). Leia as letras miúdas: ${es("plazas limitadas")} (vagas limitadas) é o tipo de linha de que uma pergunta pede que você faça uma inferência (inscreva-se cedo).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "O que o folheto quer",
  },
  {
    kicker: '1.5 · audio and chart', title: "Áudio e gráfico", sub: "um relato de rádio com uma pesquisa ao lado",
    body: `
      <p class="lede">Áudio e Gráfico é um tipo de tarefa de compreensão oral: você lê um gráfico, depois ouve uma fonte em áudio sobre o mesmo tema, e as questões perguntam sobre cada um e sobre os dois juntos.</p>
      <p>O gráfico (uma pesquisa hipotética com ${M.SURVEY.n} famílias de Puebla, no México):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Agora a reportagem, com um repórter e uma moradora (escrita para o Atlas; vozes mexicanas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Note o que o áudio faz com o gráfico. Ele transforma ${M.SURVEY.rows[0][1]}% em palavras (${es("casi dos de cada tres")}, quase duas em cada três) e destaca a barra baixa (vermelho na figura): ${es("menos de una familia de cada cuatro")} participam de atividades do bairro (${M.SURVEY.rows[M.CHART_KEY][1]}%). Depois a moradora dá o motivo que o gráfico não dá: ${es("entre semana trabajamos mucho")}.</p>
      <p>As questões que combinam fontes (${es("Según la tabla y el audio, …")}) premiam exatamente isto: o número do gráfico, a explicação da voz.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '1.6 · agreement', title: "Concordância", sub: "gênero e número, a partir do substantivo",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "O substantivo muda; suas palavras o seguem",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser e estar", sub: "dois verbos para o verbo to be",
    body: `
      <p class="lede">O espanhol divide o <i>to be</i> do inglês em dois. ${es("Ser")} diz o que algo é; ${es('estar')} diz onde está ou como está agora.</p>
      <p>O quadro conjuga os dois no presente, uma pessoa de cada vez:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>Os pares abaixo diferem por um verbo, e o sentido muda com ele:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>A armadilha é o evento. A localização leva ${es('estar')} (${es("Mi abuela está en Oaxaca")}), mas o lugar onde um evento acontece leva ${es('ser')}: ${es("La fiesta es en casa de mis tíos")}. E alguns adjetivos mudam de sentido: ${es("es aburrido")} (ele é chato), ${es("está aburrido")} (ele está entediado); ${es("es listo")} (esperto), ${es("está listo")} (pronto).</p>
      <p>${es("Vosotros")} (${es("sois, estáis")}) é o plural informal usado na Espanha; a América Latina usa ${es('ustedes')} para qualquer grupo. Você vai ouvir os dois na prova.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Ser e estar, pessoa por pessoa",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nomear uma família", sub: "parentes e os laços além do sangue",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “yo” a cada parente",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Dizer o que você gosta e pensa", sub: "gustar e os verbos como ele",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "Ouça: uma opinião com contraste")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "O verbo acompanha a coisa de que se gosta",
  },
  {
    kicker: '1.10 · circumlocution', title: "Quando você não tem a palavra", sub: "circunlocução e paráfrase",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Uma descrição onde estava a palavra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pronúncia e acento tônico", sub: "cinco vogais e as regras dos acentos",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Ouvir")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
  {
    kicker: "Exame · múltipla escolha", title: "Como funciona a múltipla escolha", sub: "11 conjuntos de 5",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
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
  land: { text: "O mundo atlântico: Europa, África e as Américas. O espanhol chegou às Américas com a Espanha a partir de 1492 e hoje é falado do Rio Grande à Terra do Fogo.", facts: () => [["oficial em", `${M.COUNTRIES} países e Porto Rico`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Um artigo escrito para o Atlas. A ideia principal é a frase 2, não a frase 1; o resto são detalhes que a mostram.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "a ideia principal e seus detalhes" : p.main > 0.5 && p.back < 0.5 ? "a ideia principal" : "ainda nada"]]; } },
  flyer: { text: "Um folheto escrito para o Atlas: material promocional. A linha de propósito convida; as linhas pequenas trazem os detalhes que uma questão pede.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (grátis)"]] },
  chart: { text: `Uma pesquisa com ${M.SURVEY.n} famílias (hipotética): o que fazem aos domingos. Era permitida mais de uma resposta, então as barras somam mais de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "A linha que o relato destaca: atividades de bairro, de que menos de uma família em cada 4 participa.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte em áudio: um repórter e uma moradora, escrita para o Atlas, com vozes em espanhol mexicano.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Uma frase em peças. O substantivo (azul) define gênero e número; o artigo e o adjetivo concordam nos dois, o verbo em número. Pinos: gênero e depois número; vermelho é feminino ou plural.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Ser e estar no presente. Ser: identidade, origem, características, hora, onde um evento acontece. Estar: localização, condições, resultados.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "Uma família em 3 gerações: os avós ao fundo, depois seus filhos, depois os netos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "A relação de “yo” com um parente, nomeada como o falante a diria.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "Uma opinião com gustar. O que se gosta é o sujeito: o verbo concorda com ele (gusta, gustan), não com a pessoa que gosta.", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlóquio: a frase continua, com uma descrição onde estaria a palavra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `A palavra que o falante não tem (“${M.GAP.missing}”). Passar para o inglês perde o ponto; descrever a palavra o mantém.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. Pelo menos uma convida a uma comparação cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "A fonte de um conjunto: na parte de leitura, um texto (um artigo, um gráfico, um texto literário, um anúncio); na parte de compreensão oral, uma gravação.", facts: () => [["conjuntos no exame", `${M.EXAM.sets}`]] },
  five: { text: "Cinco questões por conjunto, todas em espanhol, na ordem da fonte.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};

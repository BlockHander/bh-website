// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Famílias e comunidades", sub: "o mundo francófono e como funciona o curso",
    body: `
      <p class="lede">O AP French é um curso de comunicação: entender o francês que você lê e ouve, e se fazer entender, sobre vidas reais em lugares reais.</p>
      <p>O francês é língua oficial em ${M.COUNTRIES} países, em 5 continentes. A figura os acende uma região por vez: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}; ${M.OFF_MAP.join(', ')} são pequenos demais para serem desenhados. Depois, em azul, os lugares onde o francês faz parte do dia a dia sem ser oficial: o Magrebe (Marrocos, Argélia, Tunísia), Mali, Burkina Faso e Níger (que tornaram oficiais suas línguas nacionais entre 2023 e 2025 e mantiveram o francês como língua de trabalho) e a Louisiana. A Organização Internacional da Francofonia contou ${M.SPEAKERS} milhões de falantes de francês em 2022.</p>
      <p>O College Board constrói o curso sobre 3 <b>modos de comunicação</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>As 6 unidades são temas, não capítulos de gramática: ${M.UNITS.join(', ')}. A gramática é ensinada onde serve a uma tarefa. Cada capítulo aqui trata de um tema, seus objetivos de aprendizagem, as leituras e os áudios dos tipos de tarefa e a gramática de que essas tarefas precisam.</p>
      <p>A Unidade 1 pergunta: ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")} (Quais são alguns aspectos importantes dos valores e da vida familiar nas sociedades francófonas?) e ${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Onde se fala francês",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produtos, práticas, perspectivas", sub: "o que as pessoas fazem, o que praticam e por quê",
    body: `
      <p class="lede">Toda pergunta cultural da prova se resume a 3 palavras que o CED define com exatidão.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>A figura constrói um exemplo do Senegal: a cerimônia de nomeação de um recém-nascido, ${fr("le baptême")}, chamada de ${fr('ngénte')} em wolof. O <b>produto</b> (azul) é ${M.PPP[0].eg}. A <b>prática</b>: ${M.PPP[1].eg}; a criança que tem o mesmo nome é ${fr('homonyme')} dessa pessoa. Por baixo dos dois está a <b>perspectiva</b> (vermelho): ${M.PPP[2].eg}.</p>
      <p>A perspectiva é desenhada como o chão sobre o qual as outras duas se apoiam, porque é assim que as diretrizes de correção a usam. Na Apresentação do Projeto, a nota máxima em compreensão cultural exige exemplos que mostrem a relação entre as perspectivas culturais e os produtos ou práticas. Descrever o mingau vale pouco; explicar que o bebê recebe o nome diante dos vizinhos porque uma criança pertence à comunidade vale o ponto.</p>
      <p>Teste-se com qualquer exemplo: nomeie a coisa (produto), o hábito (prática) e a crença que os explica (perspectiva). Se você só consegue nomear os dois primeiros, descreveu, mas não explicou.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Uma prática apoiada numa perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Ler a ideia principal", sub: "um artigo: sobre o que é e por que foi escrito?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "A frase sobre a qual trata o artigo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalhes de apoio", sub: "achar o fato que a pergunta pede",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Os detalhes que a mostram",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "um folheto: para quem é e o que quer",
    body: `
      <p class="lede">O Material Promocional é um dos 4 tipos de tarefa de leitura: um anúncio, um folheto, uma brochura, uma página da web que vende ou convida.</p>
      <p>Este folheto de Bruxelas foi escrito para o Atlas (a casa comunitária é hipotética):</p>
      ${passage(M.FLYER.lines)}
      <p>O propósito (aceso em vermelho) está na linha ${M.FLYER.purpose + 1}: convida avós e netos a cozinhar receitas de família juntos. Fala direto ao neto com ${fr('tu')} (${fr("Ta grand-mère")}, ${fr("Viens")}), e o exemplo é belga: ${fr("la carbonnade")}, carne bovina cozida lentamente na cerveja.</p>
      <p>Os textos promocionais condensam detalhes em linhas curtas, e as questões vêm depois deles: quando (${fr("le samedi de 10 h à 12 h")}; o francês escreve as horas como ${fr("10 h")}), quanto custa (${fr('gratuit')}), como se inscrever (${fr("à l’accueil ou par téléphone")}) e quantas vagas (${M.FLYER.pairs} duplas). Leia as letras miúdas: ${fr("places limitées")} (vagas limitadas) é o tipo de linha de que uma questão pede para você inferir algo (inscreva-se cedo).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "O que o folheto quer",
  },
  {
    kicker: '1.5 · audio and chart', title: "Áudio e gráfico", sub: "um relato de rádio com uma pesquisa ao lado",
    body: `
      <p class="lede">Áudio e Gráfico é um tipo de tarefa de compreensão oral: você lê um gráfico, depois ouve uma fonte em áudio sobre o mesmo tema, e as questões perguntam sobre cada uma e sobre as duas juntas.</p>
      <p>O gráfico (uma pesquisa hipotética com ${M.SURVEY.n} famílias da cidade de Quebec):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Agora o relato, com uma repórter e uma moradora (escrito para o Atlas; vozes do Quebec):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Observe o que o áudio faz com o gráfico. Ele transforma ${M.SURVEY.rows[0][1]}% em palavras (${fr("près de deux familles sur trois")}, quase dois em cada três) e destaca a barra baixa (vermelha na figura): ${fr("moins d’une famille sur quatre")} participa de atividades do bairro (${M.SURVEY.rows[M.CHART_KEY][1]}%). Depois a moradora dá o motivo que o gráfico não pode dar: ${fr("la semaine, on travaille fort")}.</p>
      <p>O francês do Quebec aparece nas palavras: ${fr("le souper")} é a refeição da noite (no Quebec, como na Bélgica e na Suíça, ${fr("déjeuner, dîner, souper")} são café da manhã, almoço, jantar), ${fr("travailler fort")} é trabalhar duro, e ${fr('pis')} é a forma falada de ${fr('puis')} (então). Questões que combinam fontes (${fr("Selon le tableau et l’audio, …")}) recompensam exatamente isto: o número do gráfico, a explicação da voz.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '1.6 · agreement', title: "Concordância", sub: "gênero e número, a partir do substantivo",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "O substantivo muda; suas palavras o seguem",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être e avoir", sub: "ser/estar e ter, e onde o francês usa o outro",
    body: `
      <p class="lede">Os dois verbos mais usados do francês, ambos irregulares, e ambos usados onde o português não esperaria.</p>
      <p>O quadro conjuga os dois no presente, uma pessoa por vez:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>Onde o português diz <i>ser</i>, o francês muitas vezes diz <i>ter</i>:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>O deslize clássico é a idade: ${fr("J’ai seize ans")}, nunca ${fr("je suis seize")}. Outras para aprender como uma peça só: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}. Com uma profissão ou uma nacionalidade depois de ${fr('être')}, o francês omite o artigo (${fr("Elle est avocate")}), mas depois de ${fr('c’est')} o mantém (${fr("C’est une avocate")}).</p>
      <p>${fr("On")} (as pessoas em geral ou, na conversa, nós) leva a terceira pessoa do singular: ${fr("on est")}, ${fr("on a")}. Na fala, você ouvirá ${fr('on')} muito mais do que ${fr('nous')}.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être e avoir, pessoa por pessoa",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Nomear uma família", sub: "parentes e os laços além do sangue",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “moi” a cada parente",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Dizer o que você gosta e pensa", sub: "aimer, adorer, détester e o artigo que levam",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "Ouça: uma opinião com contraste")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "O artigo acompanha o verbo de gosto",
  },
  {
    kicker: '1.10 · circumlocution', title: "Quando você não tem a palavra", sub: "circunlocução e paráfrase",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Uma descrição onde estava a palavra",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pronúncia", sub: "letras mudas, liaison, vogais nasais",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "Ouvir")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)} como em ${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "A peça de que cada regra trata",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
  {
    kicker: "Exame · múltipla escolha", title: "Como funciona a múltipla escolha", sub: "11 conjuntos de 5",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "O mundo atlântico: Europa, África e Américas. O francês se espalhou da França e da Bélgica por impérios coloniais na América do Norte, no Caribe, na África e no Oceano Índico.", facts: () => [["oficial em", `${M.COUNTRIES} countries`], ["falantes (OIF, 2022)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "O francês no dia a dia sem status oficial: no Magrebe é língua da escola, dos negócios e da mídia; Mali, Burkina Faso e Níger o mantêm como língua de trabalho; na Louisiana é língua de herança, ensinada em escolas de imersão em francês.", facts: () => [['places', "Marrocos, Argélia, Tunísia, Mali, Burkina Faso, Níger, Louisiana"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Um artigo escrito para o Atlas. A ideia principal é a frase 2, não a frase 1; o resto são detalhes que a mostram.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "a ideia principal e seus detalhes" : p.main > 0.5 && p.back < 0.5 ? "a ideia principal" : "ainda nada"]]; } },
  flyer: { text: "Um folheto escrito para o Atlas: material promocional. A linha de propósito convida; as linhas pequenas trazem os detalhes que uma questão pede.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit (gratuito)"]] },
  chart: { text: `Uma pesquisa com ${M.SURVEY.n} famílias (hipotética): o que fazem aos domingos. Era permitida mais de uma resposta, então as barras somam mais de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "A linha que o relato destaca: atividades de bairro, de que menos de uma família em cada 4 participa.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte em áudio: uma repórter e uma moradora, escrito para o Atlas, com vozes do francês do Quebec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Uma frase em peças. O substantivo (azul) define gênero e número; o artigo e o adjetivo concordam nos dois, o verbo em número. Pinos: gênero e depois número; vermelho é feminino ou plural.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Être e avoir no presente. O avoir também dá idade, fome, sede, frio, necessidade e medo: j’ai seize ans, j’ai faim.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "Uma família em 3 gerações: os avós ao fundo, depois seus filhos, depois os netos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "A relação de “moi” com um parente, nomeada como o falante a diria.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "Uma opinião com adorer. Um verbo de gosto fala de uma coisa em geral, então o artigo é le, la ou les, não des.", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlóquio: a frase continua, com uma descrição onde estaria a palavra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `A palavra que o falante não tem (“${M.GAP.missing}”). Passar para o inglês perde o ponto; descrever a palavra o mantém.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["a peça", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. Pelo menos uma convida a uma comparação cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "A fonte de um conjunto: na parte de leitura, um texto (um artigo, um gráfico, um texto literário, um anúncio); na parte de compreensão oral, uma gravação.", facts: () => [["conjuntos no exame", `${M.EXAM.sets}`]] },
  five: { text: "5 questões por conjunto, todas em francês, na ordem da fonte.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};

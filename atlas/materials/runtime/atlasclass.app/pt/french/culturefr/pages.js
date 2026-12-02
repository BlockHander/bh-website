// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "Ouvir", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Língua e cultura", sub: "como uma língua carrega as pessoas que a falam",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "Onde setenta é septante",
  },
  {
    kicker: '2.1 · tu and vous', title: "Registro como distância", sub: "a mesma pergunta para três ouvintes",
    body: `
      <p class="lede">Registro é o quanto você é formal com alguém, e em francês ele está embutido no pronome e no verbo. A figura o desenha como distância.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>A mesma pergunta, três distâncias. Para um amigo a distância é pequena: ${fr('tu')}, ${fr("tu viens")}. Para um vizinho mais velho ela aumenta: ${fr('vous')}, ${fr("vous venez")}. Para o diretor aumenta de novo, com um título (${fr("Madame")}) além de ${fr('vous')}. Passar de ${fr('vous')} para ${fr('tu')} é um passo em uma relação, e o francês tem verbos para isso: ${fr('tutoyer')} e ${fr('vouvoyer')}. ${fr(M.nb("On se tutoie ?"))} pede permissão para dá-lo.</p>
      <p>O registro também é evidência quando você lê. Um texto que chama o leitor de ${fr('tu')} (${fr(M.nb("Tu arrives à Montréal… ?"))}) se dirige a jovens ou a pares; o que usa ${fr('vous')} (${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}) é formal, muitas vezes de uma empresa ou instituição. As questões sobre o público-alvo (${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}) muitas vezes se respondem pela forma de <i>você</i>.</p>
      <p>E ele varia conforme o lugar. No Québec, ${fr('tu')} chega muito mais cedo que na França, até com um garçom ou um professor. Em muitas famílias da África Ocidental, as crianças dizem ${fr('vous')} aos parentes mais velhos como sinal de respeito. A regra não é “vous é frio”; é “ouça primeiro, depois acompanhe”.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '2.2 · regional variety', title: "Contando depois de sessenta", sub: "França, Bélgica e Suíça",
    body: `
      <p class="lede">Você vai ouvir francês de muitos países na prova. Os números são onde as diferenças são mais fáceis de ver, e uma questão de compreensão oral pode girar em torno de um.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>A França constrói de 70 a 99 sobre vintes: ${fr('soixante-dix')} é 60 + 10, ${fr('quatre-vingts')} é 4 × 20, ${fr('quatre-vingt-dix-neuf')} é 4 × 20 + 10 + 9.</li>
        <li>A Bélgica e a Suíça dizem ${fr('septante')} e ${fr('nonante')}. ${fr("Huitante")} para 80 é suíço, e só nos cantões de Vaud, Valais e Friburgo; Genebra diz ${fr('quatre-vingts')} (o vermelho no quadro marca uma palavra que difere da da França).</li>
        <li>${fr('Quatre-vingts')} só leva um <i>s</i> quando nada vem depois: ${fr("quatre-vingts ans")}, mas ${fr("quatre-vingt-deux ans")}.</li>
      </ul>
      <p>Qualquer sistema está correto no seu próprio francês; basta reconhecer todos. Um preço belga de ${fr("nonante euros")} são os mesmos 90 euros de um ${fr("quatre-vingt-dix euros")} parisiense.</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "Ouça: um preço em Bruxelas", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "De setenta a noventa e nove, de três maneiras",
  },
  {
    kicker: '2.3 · the intended audience', title: "Para quem é?", sub: "um artigo e um gráfico",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "A linha que nomeia seu leitor",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dois pontos de vista", sub: "um relatório em áudio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "Ouça o relato", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "Duas visões, um laço",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Tom em um poema", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões de tom perguntam o que a voz sente, e a evidência está tanto no som e na forma quanto nas palavras.</p>
      <p>A epígrafe do poema: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) o publicou em ${fr(M.POEM.book)} em ${M.POEM.year}. O primeiro verso é construído sobre um eco: ${fr("il pleure")} (chora) soa quase como ${fr("il pleut")} (chove). A figura acende os dois lados desse eco: a chuva lá fora (azul) e o coração aqui dentro (vermelho).</p>
      <p>O tom é melancólico, um cansaço sem causa. O eu lírico procura uma e não encontra nenhuma: ${fr(M.nb("Quoi ! nulle trahison ?"))} (O quê! nenhuma traição?), ${fr("Ce deuil est sans raison")}. A última estrofe nomeia o pior: ${fr("la pire peine / De ne savoir pourquoi")}, a pior dor é não saber por quê. Os versos curtos e a repetição de ${fr('cœur')} e ${fr('pluie')} fazem o poema soar como a chuva constante que descreve.</p>
      <p>Palavras de tom para a prova: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "A chuva lá fora, o coração aqui dentro",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "Contar uma história", sub: "a cena no imparfait, os acontecimentos no passé composé",
    body: `
      <p class="lede">Toda história em francês usa dois tempos do passado ao mesmo tempo. O imparfait pinta a cena; o passé composé faz a trama andar.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "Ouça a história", 'fr-CA')}
      <p>Uma véspera de Natal em Quebec, escrita para o Atlas (a ${fr('tourtière')} é a torta de carne de um ${fr('réveillon')} quebequense). Na linha do tempo da figura, os imparfaits são trechos (azul): ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} estavam em andamento, sem começo nem fim à vista. Os passés composés são marcos (vermelho): ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} aconteceram, um após o outro, dentro da cena.</p>
      <ul>
        <li><b>Imparfait</b>: pano de fundo, descrição, hora e clima (${fr("c’était, il faisait froid")}), o que estava em andamento (${fr('préparait')}), o que costumava acontecer.</li>
        <li><b>Passé composé</b>: fatos concluídos em sequência, principalmente depois de ${fr("tout à coup")}.</li>
      </ul>
      <p>A última frase tem os dois: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}. Ela entrou (um fato); ela vinha de Paris (o pano de fundo). Na leitura, a troca de tempo mostra quando a ação começa; na escrita, acertar mostra a variedade de estruturas que a linha de controle da língua recompensa.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Trechos e marcos",
  },
  {
    kicker: '2.7 · the passé composé', title: "Formar o passé composé", sub: "avoir ou être, e o particípio",
    body: `
      <p class="lede">O passé composé tem duas palavras: um verbo auxiliar no presente e depois o particípio passado. A maioria dos verbos usa ${fr('avoir')}; uma lista curta usa ${fr('être')}. O quadro conjuga um de cada, uma pessoa por vez.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Com ${fr('être')}, o particípio concorda com o sujeito, como um adjetivo: ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}.</li>
        <li>Os verbos com ${fr('être')} são verbos de ir e vir e de mudança de estado: ${M.WITH_ETRE.map(fr).join(', ')}; e todo verbo reflexivo (${fr("je me suis levée")}).</li>
        <li>Com ${fr('avoir')}, o particípio não concorda com o sujeito (${fr("elles ont fêté")}); concorda apenas com um objeto direto colocado antes dele (${fr("la fête qu’elles ont organisée")}).</li>
      </ul>
      <p>O imparfait tem um só passo: pegue a forma ${fr('nous')} do presente, tire ${fr('-ons')} e acrescente ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}: ${M.IMPF.map(fr).join(', ')}. Só ${fr('être')} é irregular (${fr('j’étais')}).</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>Os sinais ajudam, mas quem decide é o sentido: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Expressões idiomáticas", sub: "expressões que significam mais do que suas palavras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco expressões, uma de cada vez",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Uma coisa, três palavras", sub: "O francês no mundo",
    body: `
      <p class="lede">O francês é uma só língua com vocabulários regionais. As fontes da prova vêm de muitos lugares, então a mesma coisa pode ter nomes diferentes em duas fontes do mesmo conjunto.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>As refeições são a armadilha. No Quebec, na Bélgica e na Suíça, ${fr("le déjeuner")} é o café da manhã e ${fr("le dîner")} é o almoço; na França, são o almoço e o jantar. Um convite ${fr("à dîner")} significa meio-dia em Bruxelas e a noite em Paris.</p>
      <p>Mais palavras de todo o mundo francófono:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Palavras regionais não são erros: o CED pede que você entenda ‘uma variedade de falantes da língua-alvo’, não um único padrão. Na sua própria escrita, escolha uma variedade e mantenha-se nela; e, quando não souber uma palavra, descreva-a (circunlocução, Capítulo 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Uma linha de cada vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escrever certo", sub: "acentos, letras minúsculas, espaços",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Uma marca de cada vez",
  },
  {
    kicker: '2.11 · organization', title: "Um ensaio organizado", sub: "parágrafos e as palavras que os ligam",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Cinco parágrafos, distribuídos",
  },
  {
    kicker: '2.12 · integrating sources', title: "Tecer as fontes no texto", sub: "cada fonte ligada a uma afirmação",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fontes ligadas às afirmações",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Uma comparação cultural", sub: "costumes e celebrações",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Duas celebrações, ligadas linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa Ocidental e Magrebe. O francês conta de duas maneiras o setenta e o noventa.", facts: () => [["números comparados", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) e nonante (90): Bélgica e Suíça francófona. Huitante (80) diz-se em Vaud, Valais e Friburgo.", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix e quatre-vingt-dix: França, contando de vinte em vinte. O Quebec e a maior parte da África francófona contam do mesmo jeito.", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "Um falante e um ouvinte: a distância entre eles é o registro, definido por quem é o ouvinte.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "De setenta a noventa e nove na França, na Bélgica e na Suíça francófona. Vermelho: uma palavra diferente da usada na França.", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Um artigo escrito para o Atlas, para estudantes que chegam a Montreal: a primeira linha nomeia o seu leitor.", facts: () => [['audience', "estudantes que vêm estudar, tratados por tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dois pontos de vista de um relato em áudio escrito para o Atlas, e o ponto que têm em comum (o laço vermelho).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["eles concordam", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: o poema inteiro. Azul: a chuva; vermelho: o coração.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Uma noite numa linha do tempo, do primeiro ao último momento da véspera de Natal.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "A cena, no imparfait: o que estava acontecendo, sem começo nem fim à vista.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "Os acontecimentos, no passé composé: concluídos, em ordem.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "O passé composé: fêter com avoir, arriver com être (o particípio concorda com o sujeito).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: palavra por palavra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Uma coisa, as palavras de três lugares: França, Quebec e Bélgica.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Uma pergunta digitada às pressas, corrigida uma convenção por vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Os parágrafos de um ensaio, cada um aberto por um conectivo.", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "Três fontes, cada uma ligada à afirmação que sustenta e citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Uma comparação cultural: ${M.COMPARE.left} e ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};

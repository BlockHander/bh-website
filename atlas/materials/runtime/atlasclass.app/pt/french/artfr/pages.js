// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte e criatividade", sub: "o que uma comunidade faz e o que ela diz",
    body: `
      <p class="lede">A Unidade 3 pergunta como a arte molda a vida cotidiana, como reflete e questiona as perspectivas de uma cultura, como as comunidades a valorizam e como ela registra a história.</p>
      <p>A figura marca cinco lugares de arte e festivais no mundo francófono:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Os contextos da unidade são arquitetura, patrimônio artístico, beleza e estética, moda e design, literatura e artes visuais e cênicas. Duas de suas perguntas essenciais, no francês do CED: ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} e ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>Esta unidade importa duas vezes. Suas habilidades de leitura (dados, tendências, como um texto é construído) percorrem toda a seção de múltipla escolha. E é nela que o projeto do curso é construído: pesquisa, um esboço e a Apresentação do Projeto que você faz no dia da prova.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "Cinco lugares de arte e festivais",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Um instrumento como produto", sub: "a kora, o griot e por que importam",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "Ouça: uma frase sobre a kora")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Um instrumento apoiado em uma perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Lendo os dados", sub: "um gráfico e o relatório que fala dele",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Padrões e tendências", sub: "o que muda e quando vira",
    body: `
      <p class="lede">Uma tendência é a direção de muitos pontos de dados juntos. As questões de tendência perguntam para que lado, quando virou e em quanto.</p>
      <p>A figura mostra seis anos de visitantes de um museu de arte da cidade, em milhares (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Leia como uma história com uma virada. Os visitantes caíram de ${T.v[0]} mil para ${T.v[lo]} mil em ${T.years[lo]} (vermelho), depois subiram todo ano, passando o nível de ${T.years[0]} em ${T.years[up]}.</p>
      <p>O francês das tendências vale a pena ser aprendido como um conjunto:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")} (subir); ${fr("diminuer, baisser, chuter")} (cair); ${fr("rester stable")} (manter-se estável).</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")} (atingir o pico / atingir o fundo); ${fr('dépasser')} (superar); ${fr("se redresser, reprendre")} (recuperar-se).</li>
        <li>${fr("le double, la moitié, un tiers")}; ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}; ${fr("sept sur dix")}.</li>
      </ul>
      <p>Uma escolha típica: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} Verdadeiro aqui. Suas armadilhas: ${fr("a diminué de façon constante")} (caiu uma só vez) e ${fr("est restée stable")} (nunca caiu). Nos números franceses, o separador decimal é a vírgula e os milhares levam um espaço: ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Uma queda, depois uma recuperação",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Como um artigo é construído", sub: "gancho, contexto, desenvolvimento, voz, conclusão",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada frase e sua função",
  },
  {
    kicker: '3.5 · literary text', title: "Um texto literário", sub: "Hugo e a forma de um poema",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões perguntam o que ele significa e como é construído.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Ouça o poema", 'lecture')}
      <p>(“Amanhã, ao amanhecer, na hora em que o campo embranquece, eu partirei. Veja, eu sei que você me espera…”)</p>
      <p>A estrutura é uma <b>viagem contada no futuro</b>, desenhada na figura em três etapas, uma por estrofe: a partida (${fr("je partirai, j’irai")}), a caminhada em si (${fr("je marcherai")}), a chegada. Por onze versos o leitor pode acreditar que é um amante indo ao encontro de alguém. O verso 11 vira o jogo (vermelho): ${fr("je mettrai sur ta tombe")}. O ‘você’ que espera está morto. Hugo datou o poema de 3 de setembro de 1847, véspera do quarto aniversário da morte de sua filha Léopoldine.</p>
      <p>Questões sobre um poema como este:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} O futuro simples (${fr("le futur simple")}).</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} Que a pessoa está morta: a virada do poema.</li>
        <li>Vocabulário de literatura: ${fr("le vers")} (verso), ${fr("la strophe")} (estrofe), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')} (${fr("j’irai… j’irai")}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "Três estrofes, uma caminhada",
  },
  {
    kicker: '3.6 · promotional material', title: "Um cartaz", sub: "título, detalhes e o chamado à ação",
    body: `
      <p class="lede">O material promocional é feito para levar você a fazer algo. Sua estrutura é quase sempre a mesma: um título que chama a atenção, detalhes que informam, um chamado à ação.</p>
      <p>Um cartaz escrito para o Atlas (o festival é hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>O título (azul) nomeia o evento; as linhas 3 a 5 são os fatos de que o leitor precisa (quando, onde, quanto custa, o que há para crianças); a linha ${M.POSTER.call + 1} (vermelho) é o chamado à ação: ${fr(M.POSTER.lines[M.POSTER.call])} Observe ${fr('vous')}: a publicidade francesa costuma se dirigir ao público como ${fr('vous')}, polido e plural ao mesmo tempo, onde um cartaz em espanhol muitas vezes diria ${fr('tú')}.</p>
      <p>Leia horas e datas à moda francesa: ${fr("14 h")} são 2 horas da tarde, e o dia vem antes do mês (${fr("le 1er juin")}, com ${fr('1er')} para o primeiro). As questões sobre cartazes vão atrás do público (${fr("À qui s’adresse l’affiche ?")}), do propósito, dos detalhes e da inferência: ${fr("dans la limite des places disponibles")} (enquanto houver lugares) sugere que chegar cedo é prudente.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "O que o cartaz pede que você faça",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Unindo ideias com qui e que", sub: "pronomes relativos como coesão",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Duas frases viram uma",
  },
  {
    kicker: '3.8 · transitions', title: "Transições", sub: "palavras que dizem ao ouvinte para onde você vai",
    body: `
      <p class="lede">As transições são placas de sinalização: cada uma diz ao ouvinte como a ideia seguinte se relaciona com a anterior. O quadro as agrupa por função, uma linha por vez.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>Duas advertências:</p>
      <ul>
        <li>${fr("Bien que")} (embora) pede o subjuntivo: ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")} (mesmo que) pede o indicativo: ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} dá uma razão que o ouvinte já aceita; ${fr("parce que")} dá uma informação nova; ${fr("c’est pourquoi")} e ${fr('donc')} dão um resultado.</li>
      </ul>
      <p>Em uma apresentação, acrescente as transições que estruturam uma fala: ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}. Faladas, elas fazem o que os parágrafos fazem no papel.</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "Ouça: transições em uma fala")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Transições, uma função por vez",
  },
  {
    kicker: '3.9 · comparisons', title: "Comparando", sub: "plus, moins e aussi … que",
    body: `
      <p class="lede">A comparação é a gramática de descrever a arte: este edifício, aquele estilo, antes e agora.</p>
      <p>Na figura, a catedral (azul) muda de altura ao lado do museu, e a linha vermelha marca a altura do museu:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Com adjetivos: ${fr("plus / moins / aussi + adjetivo + que")}. O adjetivo continua concordando: ${fr("La tour est plus haute que le musée.")}</li>
        <li>Com substantivos: ${fr("plus de / moins de / autant de + substantivo + que")} (${fr("autant de tableaux que")}); com verbos, ${fr("plus que, moins que, autant que")} (${fr("Elle peint plus que moi.")}).</li>
        <li>O superlativo repete o artigo quando o adjetivo vem depois do substantivo: ${fr("l’œuvre la plus célèbre du musée")}. Observe ${fr('de')} (de / em) depois dele, e não ${fr('dans')}.</li>
        <li>Formas irregulares: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr("Meilleur")} é o adjetivo (um filme melhor), ${fr('mieux')} o advérbio (ela canta melhor).</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Mais alto, tão alto, menos alto",
  },
  {
    kicker: '3.10 · register', title: "Tu ou vous", sub: "um amigo, ou um júri",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `Ouça: ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '3.11 · research strategies', title: "Pesquisando o projeto", sub: "das fontes aos fatores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Cada fonte ligada a um fator",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "A Apresentação do Projeto", sub: `${M.PRES.prep} minutos para preparar, ${M.PRES.talk} para falar`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "Ouça: uma abertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, na ordem em que são faladas",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Ritmo e entonação", sub: "como uma afirmação vira uma pergunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Ouça: a pergunta" : "Ouça: a afirmação")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "A altura da voz, sílaba por sílaba",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O mundo francófono dos dois lados do Atlântico: França, África Ocidental, Haiti e Québec.", facts: () => [["lugares marcados", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Museus: a barra que o relatório destaca e explica com as visitas escolares.", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte de áudio: um repórter e uma jovem de Montréal, escrita para o Atlas, em francês do Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "O ano em que a tendência se quebra: o ponto mais baixo, depois do qual todo ano sobe.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de novo acima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Um artigo escrito para o Atlas, frase por frase: o que cada uma faz.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »: três estrofes, doze versos, uma caminhada contada no futuro.", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "A caminhada, uma estrofe por vez. A terceira (vermelho) vira o poema: quem espera está em uma sepultura.", facts: s => [["estrofes mostradas", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Um cartaz escrito para o Atlas: título, detalhes, chamado à ação.", facts: () => [["chamado à ação", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Uma frase com uma oração relativa: qui substitui o sujeito repetido.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "A segunda frase. Seu sujeito repete o da primeira, então ela pode virar uma oração relativa.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Transições agrupadas por função.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "Um museu hipotético (à esquerda) e uma catedral (à direita).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "A altura do museu, transportada: acima dela, plus haut; no mesmo nível, aussi haut que; abaixo, moins haut.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "O registro como distância: tu para um amigo, vous para um júri.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `Pesquisa para um tema de prática: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `A apresentação em cinco partes: ${M.PRES.talk} minutos, pelo menos ${M.PRES.factors} fatores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "As mesmas palavras como afirmação e como pergunta: só a altura da voz na última sílaba muda.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Famílias e comunidades", sub: "o mundo de língua alemã e como o curso funciona",
    body: `
      <p class="lede">AP German é um curso de comunicação: entender o alemão que você lê e ouve e se fazer entender, falando de vidas reais em lugares reais.</p>
      <p>O alemão é língua oficial em ${M.COUNTRIES} países: ${M.REGIONS.map(r => de(r.de)).join(', ')} e ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')} (o leste de língua alemã da Bélgica), e em ${de("Südtirol")}, uma província da Itália. A figura os acende um por vez; os menores são pontos. O curso pede que você conheça esses lugares como comunidades, não como uma lista: o que as pessoas fazem, o que elas vivem e por quê.</p>
      <p>O College Board constrói o curso sobre três <b>modos de comunicação</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>As seis unidades são temas, não capítulos de gramática: ${M.UNITS.join(', ')}. A gramática é ensinada onde serve a uma tarefa. Cada capítulo aqui parte de um tema, seus objetivos de aprendizagem, as leituras e os áudios dos tipos de tarefa e a gramática de que essas tarefas precisam.</p>
      <p>A Unidade 1 pergunta: ${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")} (Como as famílias e as comunidades vivem o mundo de hoje?)</p>
    `,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Onde se fala alemão",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produtos, práticas, perspectivas", sub: "o que as pessoas fazem, o que praticam e por quê",
    body: `
      <p class="lede">Toda pergunta cultural da prova se resume a três palavras que o CED define com exatidão.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>A figura monta um exemplo. O <b>produto</b> é o bolo de domingo (azul), muitas vezes feito em casa. A <b>prática</b> é ${de("Kaffee und Kuchen")}: por volta das três da tarde de domingo, a família, e muitas vezes os avós, se reúne à mesa para o café com bolo. Por baixo dos dois está a <b>perspectiva</b> (vermelho): ${M.PPP[2].eg}.</p>
      <p>Essa perspectiva está escrita em lei. Na Alemanha, o Artigo 140 da Lei Fundamental mantém a regra da Constituição de Weimar que protege o domingo como dia de descanso, e a maioria das lojas fecha; a Áustria também fecha as lojas aos domingos. A palavra para isso é ${de("die Sonntagsruhe")}, o sossego do domingo.</p>
      <p>A perspectiva é desenhada como o chão em que as outras duas se apoiam, porque é assim que as diretrizes de correção a usam: uma nota máxima em compreensão cultural exige exemplos que expliquem como produtos ou práticas se relacionam com perspectivas. Descrever o bolo rende pouco; explicar que a tarde é longa porque o domingo pertence à família rende o ponto.</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Uma prática apoiada numa perspectiva",
  },
  {
    kicker: '1.2 · the main idea', title: "Ler a ideia principal", sub: "um artigo: sobre o que é e por que foi escrito?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "A frase sobre a qual trata o artigo",
  },
  {
    kicker: '1.3 · supporting details', title: "Detalhes de apoio", sub: "achar o fato que a pergunta pede",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("Smartphone")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Os detalhes que a mostram",
  },
  {
    kicker: '1.4 · promotional material', title: "Material promocional", sub: "um folheto: para quem é e o que quer",
    body: `
      <p class="lede">Material promocional é um dos quatro tipos de tarefa de leitura: um anúncio, um folheto, um prospecto, uma página da web que vende ou convida.</p>
      <p>Este folheto foi escrito para o Atlas; o repair café, no bairro de Lend, em Graz, na Áustria, é hipotético (os repair cafés em si são comuns nos países de língua alemã):</p>
      ${passage(M.FLYER.lines)}
      <p>O propósito (em vermelho) está na linha ${M.FLYER.purpose + 1}: ${de(M.FLYER.lines[M.FLYER.purpose])} Ele convida as pessoas a trazer coisas quebradas e consertá-las juntas. A forma de comando ${de("Traga … com você")} fala com o leitor por ${de('du')}, como a maioria dos anúncios dirigidos ao grande público faz hoje.</p>
      <p>Os textos promocionais comprimem detalhes em linhas curtas, e as perguntas vão atrás deles: quando (${de("jeden ersten Samstag im Monat")}), quanto custa (${de("Eintritt frei")}), quem ajuda (${de('ehrenamtliche')} eletricistas, costureiros e carpinteiros) e o limite (${M.FLYER.items} itens por pessoa). A manchete ${de("Wegwerfen? Nicht mit uns!")} (Jogar fora? Aqui não!) dá nome à perspectiva por trás da prática: as coisas merecem ser conservadas.</p>
    `,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "O que o folheto quer",
  },
  {
    kicker: '1.5 · audio and chart', title: "Áudio e gráfico", sub: "um relato de rádio com uma pesquisa ao lado",
    body: `
      <p class="lede">Áudio e gráfico é um tipo de tarefa de compreensão oral: você lê um gráfico, depois ouve uma fonte de áudio sobre o mesmo tema, e as perguntas tratam de cada um e dos dois juntos.</p>
      <p>O gráfico (uma pesquisa hipotética com ${M.SURVEY.n} famílias de Viena):</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Agora a reportagem, com um repórter e um morador (escrita para o Atlas; vozes austríacas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG)}
      <p>Repare no que o áudio faz com o gráfico. Ele transforma ${M.SURVEY.rows[0][1]}% em palavras (${de("fast zwei von drei")}, quase duas em três) e destaca a barra baixa (vermelho): ${de("weniger als jede fünfte")} família participa de um clube (${M.SURVEY.rows[M.CHART_KEY][1]}%). Depois o morador dá o motivo que o gráfico não dá: ${de("Unter der Woche sind wir alle so eingespannt")} (durante a semana estamos todos muito ocupados).</p>
      <p>Ouça a Áustria nas vozes: a saudação ${de("Grüß Gott")}, e ${de('fix')} no sentido austríaco de “estabelecido, certo”. As questões que combinam fontes (${de("Laut der Tabelle und dem Bericht …")}) premiam exatamente isto: o número do gráfico, a explicação da voz.</p>
    `,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "três gêneros, um plural e as palavras que acompanham o substantivo",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "O substantivo muda; suas palavras o seguem",
  },
  {
    kicker: '1.7 · the four cases', title: "Os quatro casos", sub: "o artigo diz quem faz o quê a quem",
    body: `
      <p class="lede">O alemão marca a função de cada sintagma nominal na frase pelo artigo. São quatro esses casos.</p>
      <p>A frase da figura contém os quatro: ${de(M.SENTENCE.words.join(' ') + '.')} (${M.SENTENCE.en}) Cada substantivo é masculino, mas seu artigo muda conforme a função, e o quadro ao fundo acende a forma que ele toma:</p>
      <table class="data"><tr><th>caso</th><th>pergunta</th><th>aqui</th><th>função</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>No acusativo, só o masculino muda: ${de("der → den")}. ${de("Die")} e ${de('das')} ficam iguais.</li>
        <li>As preposições pedem um caso fixo: ${de("mit, bei, nach, von, zu, aus, seit")} pedem o dativo (${de("mit dem Opa")}); ${de("für, ohne, gegen, durch, um")} o acusativo (${de("für den Opa")}).</li>
        <li>O genitivo é usado sobretudo na escrita; na fala, ${de('von')} + dativo muitas vezes o substitui (${de("der Ball von dem Nachbarn")}, ${de("vom Nachbarn")}).</li>
      </ul>
    `,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "Cada artigo acende seu caso",
  },
  {
    kicker: '1.8 · word order', title: "O verbo vem em segundo lugar", sub: "qualquer elemento pode vir primeiro; o verbo nunca se move",
    body: `
      <p class="lede">Numa oração declarativa alemã, o verbo conjugado é o segundo elemento. O que vem primeiro é escolha sua; o verbo fica onde está, e o sujeito passa para trás dele se outro elemento ocupar a frente.</p>
      <p>A figura desliza os sintagmas de uma frase em torno do verbo (vermelho) na posição 2:</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>primeiro: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>As três significam ${M.V2.en} A terceira só é possível porque os casos marcam os papéis: ${de("den Enkel")} é acusativo, então é quem recebe a visita onde quer que esteja. Pô-lo em primeiro lugar lhe dá peso (é o neto, e não outra pessoa, que ele visita).</p>
      <ul>
        <li>O elemento em primeiro lugar pode ser longo: ${de("Jeden Sonntag nach dem Mittagessen besucht …")}; ele ainda conta como um só.</li>
        <li>${de("Und, aber, oder, denn, sondern")} ficam fora da contagem: ${de("…, aber am Sonntag besucht der Opa …")}.</li>
        <li>As perguntas de sim ou não põem o verbo em primeiro: ${de("Besucht der Opa den Enkel?")} As palavras interrogativas ocupam a posição 1: ${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>Começar com uma expressão de tempo e inverter é um jeito rápido de mostrar variedade de estruturas nas tarefas de fala.</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "Escute: uma expressão de tempo primeiro")}
    `,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "O verbo ocupa o segundo lugar",
  },
  {
    kicker: '1.9 · family vocabulary', title: "Nomear uma família", sub: "parentes e as famílias que as pessoas formam",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "De “ich” a cada parente",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "Dizer o que você gosta e pensa", sub: "gefallen, mögen e opiniões com um motivo",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "Ouça: uma opinião com contraste")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "O verbo acompanha a coisa de que se gosta",
  },
  {
    kicker: '1.11 · circumlocution', title: "Quando você não tem a palavra", sub: "circunlocução e paráfrase",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Uma descrição onde estava a palavra",
  },
  {
    kicker: '1.12 · pronunciation', title: "Pronúncia e acento tônico", sub: "trema, ch e a sílaba tônica",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Ouvir")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "A sílaba tônica, palavra por palavra",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "As Perguntas e Respostas do Projeto", sub: "quatro perguntas, cada uma ouvida duas vezes, 40 segundos cada",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Ouça: a introdução", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pergunta ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Perguntas atravessando a lacuna",
  },
  {
    kicker: "Exame · múltipla escolha", title: "Como funciona a múltipla escolha", sub: "11 conjuntos de 5",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "A Europa Central em relevo de papel. O alemão é falado no meio do continente, do Mar do Norte e do Báltico até os Alpes.", facts: () => [["oficial em", `${M.COUNTRIES} países e o Tirol do Sul (Itália)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["Alemã", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["Alemã", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Um artigo escrito para o Atlas. A ideia principal é a frase 2, não a frase 1; o resto são detalhes que a mostram.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "a ideia principal e seus detalhes" : p.main > 0.5 && p.back < 0.5 ? "a ideia principal" : "ainda nada"]]; } },
  flyer: { text: "Um folheto escrito para o Atlas: material promocional. A linha de propósito convida; as linhas pequenas trazem os detalhes que uma questão pede.", facts: () => [['limit', `${M.FLYER.items} itens por pessoa`], ['entry', "Eintritt frei (grátis)"]] },
  chart: { text: `Uma pesquisa com ${M.SURVEY.n} famílias (hipotética): o que fazem no fim de semana. Era permitido dar mais de uma resposta, então as barras somam mais de 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "A linha que a reportagem destaca: os clubes, de que menos de uma família em cada cinco participa.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte de áudio: um repórter e um morador, escrita para o Atlas, falada em alemão austríaco.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Uma frase em peças. O substantivo (azul) define gênero e número; o artigo e o adjetivo o seguem, e o verbo segue o número. Pinos: gênero (feminino em vermelho, neutro em azul) e depois número (plural em vermelho).", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "Uma frase com os quatro casos. Todos os substantivos aqui são masculinos, então só o artigo mostra a função de cada um.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "O artigo definido em todos os casos e gêneros. Aprenda-o como uma grade: a coluna do masculino é a que mais muda.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "Verbo em segundo lugar: um elemento na frente, depois o verbo conjugado, depois o resto. O sujeito vai para trás do verbo quando outra coisa vem primeiro.", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "Uma família em 3 gerações: os avós ao fundo, depois seus filhos, depois os netos.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "A relação de “ich” com um parente, nomeada como o falante a diria.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "Uma opinião com gefallen. O que agrada é o sujeito: o verbo concorda com ele (gefällt, gefallen), e quem gosta está no dativo (mir).", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Circunlóquio: a frase continua, com uma descrição onde estaria a palavra.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `A palavra que o falante não tem (“${M.GAP.missing}”). Passar para o inglês perde o ponto; descrever a palavra o mantém.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "O interlocutor (gravado) e você. Cada pergunta é ouvida duas vezes; você responde em 40 segundos.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "As quatro perguntas, nunca vistas antes. Pelo menos uma convida a uma comparação cultural.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "A fonte de um conjunto: na parte de leitura, um texto (um artigo, um gráfico, um texto literário, um anúncio); na parte de compreensão oral, uma gravação.", facts: () => [["conjuntos no exame", `${M.EXAM.sets}`]] },
  five: { text: "Cinco questões por conjunto, todas em alemão, na ordem da fonte.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};

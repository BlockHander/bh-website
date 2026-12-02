// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "Ouvir", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Língua e cultura", sub: "como uma língua carrega as pessoas que a falam",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "Onde se diz vos e vosotros",
  },
  {
    kicker: '2.1 · tú and usted', title: "Registro como distância", sub: "a mesma pergunta para três ouvintes",
    body: `
      <p class="lede">O registro é o quanto você é formal com alguém, e em espanhol ele está embutido no verbo. A figura o desenha como distância.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>A mesma pergunta, três distâncias. Com um amigo, a distância é pequena: ${es('tú')}, ${es('vienes')}. Com um vizinho mais velho, ela aumenta: ${es('usted')}, que pede o verbo na terceira pessoa (${es('viene')}). Com a diretora, aumenta de novo, com um título (${es("señora directora")}) além de ${es('usted')}.</p>
      <p>O registro também é pista na leitura. Um texto que trata o leitor por ${es('tú')} (${es("¿Vienes a estudiar…?")}) é dirigido a jovens ou colegas; um que usa ${es('usted')} (${es("Estimado cliente, le informamos…")}) é formal, muitas vezes de uma empresa ou instituição. As questões sobre o público-alvo (${es("¿A quién va dirigido el texto?")}) muitas vezes se resolvem pela forma de <i>você</i>.</p>
      <p>E ele varia conforme o lugar. Em partes da Colômbia e da Costa Rica, muitas famílias usam ${es('usted')} entre si, como sinal de carinho e não de distância. A regra não é “usted é frio”; é “ouça primeiro, depois acompanhe”.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "Cinco jeitos de dizer você", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">Você vai ouvir os cinco na prova, cujas fontes vêm de todo o mundo hispânico. É preciso reconhecer todos e, ao falar, usar um sistema de forma coerente.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>uso</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>As formas de ${es('vos')} no presente têm o acento na terminação: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; e ${es("vos sos")} para <i>você é</i>.</li>
        <li>${es("Usted")} e ${es('ustedes')} usam as formas da terceira pessoa, porque historicamente eram tratamentos de respeito: ${es("vuestra merced")}, <i>vossa mercê</i>.</li>
        <li>A linha de ${es('vosotros')} (azul na figura) é só da Espanha: ${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>Para falar e escrever, qualquer variedade é correta; misturá-las na mesma frase não é. Escolha ${es('tú')} (ou ${es('vos')}) para amigos e ${es('usted')} para o formal, e mantenha os verbos e pronomes que combinam com a escolha (${es('te')} com ${es('tú')}, ${es('le/lo/la')} com ${es('usted')}).</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "Ouça: vos, da Argentina", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Cinco formas, uma linha de cada vez",
  },
  {
    kicker: '2.3 · the intended audience', title: "Para quem é?", sub: "um artigo e um gráfico",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "A linha que nomeia seu leitor",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dois pontos de vista", sub: "um relatório em áudio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Ouça o relato", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Duas visões, um laço",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Tom em um poema", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões de tom perguntam o que a voz sente, e a evidência está tanto na forma quanto nas palavras.</p>
      ${verse(M.POEM.lines)}
      <p>Gustavo Adolfo Bécquer (1836–1870) escreveu os poemas de amor mais citados em espanhol; as Rimas saíram no ano seguinte à sua morte. Verso a verso: as andorinhas escuras voltarão a pendurar seus ninhos na sua sacada (azul na figura), mas as que pararam para contemplar a sua beleza e a minha felicidade, as que aprenderam nossos nomes, ${es("ésas… ¡no volverán!")} (vermelho).</p>
      <p>O tom é nostálgico e resignado, e a estrutura o produz. Cada estrofe promete um retorno (${es('volverán')}) e a seguinte o tira (${es("no volverán")}). As reticências (${es('Ésas…')}) são uma pausa antes do golpe. Note a grafia antiga: as edições de Bécquer escreviam a preposição ${es('a')} com acento, ${es('á')}; hoje ela não tem.</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "O que volta e o que não volta",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "Contar uma história", sub: "a cena no imperfeito, os acontecimentos no pretérito perfeito",
    body: `
      <p class="lede">Toda história em espanhol usa dois tempos do passado ao mesmo tempo. O imperfeito pinta a cena; o pretérito perfeito faz a trama andar.</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "Ouça a história")}
      <p>Na linha do tempo da figura, os imperfeitos são trechos (azul): ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} estavam em andamento, sem começo nem fim à vista. Os pretéritos perfeitos são marcos (vermelho): ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} aconteceram, um após o outro, dentro da cena.</p>
      <ul>
        <li><b>Imperfeito</b>: pano de fundo, descrição, hora e clima (${es("era, hacía frío")}), o que estava em andamento (${es('preparaba')}), o que costumava acontecer.</li>
        <li><b>Pretérito perfeito</b>: acontecimentos concluídos em sequência, especialmente depois de ${es("de repente")}.</li>
      </ul>
      <p>A última linha tem os dois: ${es("entró mi prima, que llegaba de Madrid")}. Ela entrou (um acontecimento); ela vinha de Madri (o pano de fundo dele). Na leitura, a troca avisa quando a ação começa; na escrita, acertá-la mostra a variedade de estruturas que a linha de controle da língua recompensa.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Trechos e marcos",
  },
  {
    kicker: '2.7 · the two past tenses', title: "Formar o passado", sub: "celebrar, no pretérito perfeito e no imperfeito",
    body: `
      <p class="lede">O quadro conjuga um verbo regular nos dois tempos do passado, uma pessoa de cada vez.</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>O pretérito perfeito leva acento escrito em ${es('yo')} e ${es('él')}: ${es("celebré, celebró")}. Sem ele, ${es('celebro')} é o presente.</li>
        <li>O pretérito perfeito de ${es('nosotros')} é igual ao presente (${es('celebramos')}); o contexto decide.</li>
        <li>Nos verbos ${es('-er')} e ${es('-ir')}, o imperfeito termina em ${es('-ía')}: ${es("comía, vivíamos")}. Só três verbos são irregulares no imperfeito: ${es("ser (era), ir (iba), ver (veía)")}.</li>
      </ul>
      <p>Palavras que sinalizam cada tempo:</p>
      <table class="data"><tr><td>pretérito perfeito</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>imperfeito</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Os sinais ajudam, mas é o sentido que decide: ${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Expressões idiomáticas", sub: "expressões que significam mais do que suas palavras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco expressões, uma de cada vez",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Uma coisa, três palavras", sub: "O espanhol no mundo",
    body: `
      <p class="lede">O espanhol é uma só língua com vocabulários regionais. As fontes da prova vêm de muitos países, então a mesma coisa pode ter nomes diferentes em duas fontes de um mesmo conjunto.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Duas ressalvas. Uma palavra pode significar coisas diferentes em lugares diferentes: ${es('camión')} é um caminhão em todo lugar e, no México, também um ônibus urbano. E palavras regionais não são erros: o CED pede que você entenda ‘uma variedade de falantes da língua-alvo’, não um único padrão.</p>
      <p>Na sua própria escrita, escolha uma variedade e fique nela, e quando não souber uma palavra regional, descreva-a (circunlocução, Capítulo 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Uma linha de cada vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escrever certo", sub: "pontos de interrogação, acentos, letras minúsculas",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Uma marca de cada vez",
  },
  {
    kicker: '2.11 · organization', title: "Um ensaio organizado", sub: "parágrafos e as palavras que os ligam",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Cinco parágrafos, distribuídos",
  },
  {
    kicker: '2.12 · integrating sources', title: "Tecer as fontes no texto", sub: "cada fonte ligada a uma afirmação",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fontes ligadas às afirmações",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Uma comparação cultural", sub: "costumes e celebrações",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Duas celebrações, ligadas linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O mundo atlântico. O espanhol diz “você” de maneira diferente em cada lado dele, e dentro de cada país.", facts: () => [["formas de “você”", `${M.YOU.length}`]] },
  general: { text: "O voseo é geral: vos é o “você” informal do dia a dia, na fala e muitas vezes na escrita.", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "Voseo só em algumas regiões ou registros, ao lado de tú (desenhado em quadradinhos menores: não é o país inteiro).", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros: o “vocês” informal da Espanha. A América Latina usa ustedes para qualquer grupo.", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "Um falante e um ouvinte: a distância entre eles é o registro, definido por quem é o ouvinte.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "As cinco formas de “você” no presente de hablar, comer e ser.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Um artigo escrito para o Atlas, para estudantes que chegam a Medellín: sua primeira linha nomeia o seu leitor.", facts: () => [['audience', "estudantes que vêm estudar, tratados por tú"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dois pontos de vista de um relato em áudio escrito para o Atlas, e o ponto que têm em comum (o laço vermelho).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["eles concordam", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: as duas primeiras estrofes. Azul: o que voltará; vermelho: o que não voltará.`, facts: () => [['tone', "nostálgico, resignado"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Uma noite numa linha do tempo, do primeiro ao último momento da Nochebuena.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "A cena, no imperfeito: o que estava acontecendo, sem começo nem fim à vista.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "Os acontecimentos, no pretérito perfeito: concluídos, em ordem.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "Celebrar no pretérito perfeito e no imperfeito.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: palavra por palavra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Uma coisa, as palavras de três países: Espanha, México e Argentina.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Uma pergunta digitada às pressas, corrigida uma convenção por vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Os parágrafos de um ensaio, cada um aberto por um conectivo.", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "Três fontes, cada uma ligada à afirmação que sustenta e citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Uma comparação cultural: ${M.COMPARE.left} e ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};

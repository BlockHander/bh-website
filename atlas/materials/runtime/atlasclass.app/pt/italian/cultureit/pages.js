// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "Ouvir", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Língua e cultura", sub: "como uma língua carrega as pessoas que a falam",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "Onde se fala italiano",
  },
  {
    kicker: '2.1 · tu and Lei', title: "Registro como distância", sub: "a mesma pergunta para três ouvintes",
    body: `
      <p class="lede">O registro é o quanto você é formal com alguém, e em italiano ele está embutido no verbo. A figura o desenha como distância.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>A mesma pergunta, três distâncias. A um amigo a distância é pequena: ${it('tu')}, ${it('vieni')}. A uma vizinha mais velha ela aumenta: ${it("Lei")}, que leva o verbo na terceira pessoa (${it('viene')}), a mesma forma de <i>ela</i>. Para o diretor ela aumenta de novo, com um título (${it('professoressa')}) além de ${it("Lei")}.</p>
      <p>Ao escrever a alguém de modo formal, use maiúscula em ${it("Lei")} e em seus pronomes (${it("La ringrazio")}, ${it("Le scrivo")}): isso marca respeito na página.</p>
      <p>O registro também é evidência quando você lê. Um texto que se dirige ao leitor com ${it('tu')} (${it("Sei appena arrivato…?")}) tem como alvo jovens ou colegas; um que usa ${it("Lei")} (${it("Gentile cliente, La informiamo che…")}) é formal, muitas vezes de uma empresa ou instituição. As questões sobre o público pretendido (${it("A chi si rivolge il testo?")}) costumam ser respondidas pela forma de <i>você</i>.</p>
      <p>Passar de ${it("Lei")} para ${it('tu')} é um pequeno acontecimento por si só: ${it("Diamoci del tu!")} (vamos usar tu), em geral oferecido pela pessoa mais velha ou mais graduada.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "Quatro maneiras de dizer você", sub: "uma pessoa ou várias, próximo ou formal",
    body: `
      <p class="lede">O italiano tem quatro formas de <i>você</i>, e é preciso reconhecer todas; duas fazem quase todo o trabalho.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>uso</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} e ${it("Loro")} levam as formas da terceira pessoa, porque começaram como títulos de cortesia (<i>vossa senhoria</i>), que são gramaticalmente femininos.</li>
        <li>Para um grupo, ${it('voi')} é hoje a forma usual, até numa loja ou num escritório: ${it("Signori, cosa prendete?")} ${it("Loro")} sobrevive num atendimento muito formal: ${it("I signori desiderano?")}</li>
        <li>Em partes do Sul, falantes mais velhos ainda usam ${it('voi')} para tratar uma pessoa com respeito, forma que o italiano padrão substituiu por ${it("Lei")}. Você pode ouvi-la em filmes ambientados em Nápoles.</li>
      </ul>
      <p>Na sua própria fala e escrita, escolha ${it('tu')} ou ${it("Lei")} conforme a situação e mantenha os verbos e pronomes que a acompanham (${it('ti')} com ${it('tu')}, ${it("La, Le")} com ${it("Lei")}). Trocar no meio de uma resposta é o erro que a rubrica percebe.</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "Ouça: Lei, a um desconhecido")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Quatro formas, uma linha de cada vez",
  },
  {
    kicker: '2.3 · the intended audience', title: "Para quem é?", sub: "um artigo e um gráfico",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "A linha que nomeia seu leitor",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dois pontos de vista", sub: "um relatório em áudio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Ouça o relato", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Duas visões, um laço",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Tom em um poema", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões de tom perguntam o que a voz sente, e a evidência está tanto na forma quanto nas palavras.</p>
      ${verse(M.POEM.lines)}
      <p>Giacomo Leopardi (1798–1837) escreveu estas quinze linhas em 1819 em Recanati, sua cidade natal, nas Marcas; estão entre as linhas mais estudadas nas escolas italianas. O poeta está sentado numa colina solitária (${it("ermo colle")}) atrás de uma sebe que esconde o horizonte (azul na figura). Como não consegue ver, ele imagina: espaços sem fim, silêncios sobre-humanos, eternidade. O pensamento se afoga nessa imensidão, e ${it("il naufragar m’è dolce in questo mare")}: o naufrágio lhe é doce nesse mar (vermelho).</p>
      <p>O tom passa da afeição tranquila (${it("Sempre caro mi fu")}) por um momento de medo (${it("il cor non si spaura")}: o coração quase se assusta) até uma doce rendição. A forma ajuda: as frases atravessam o fim dos versos (${it("interminati / Spazi")}), de modo que o leitor também segue adiante, para além de todo limite.</p>
      <p>Formas antigas que você encontrará na poesia: ${it('cor')} por ${it('cuore')}, ${it('pensier')} por ${it('pensiero')}, ${it('vo')} por ${it('vado')}. Reconheça-as; não as escreva.</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "A sebe e o mar que há além dela",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "Contar uma história", sub: "a cena no imperfetto, os acontecimentos no passato prossimo",
    body: `
      <p class="lede">Uma história em italiano usa dois tempos do passado ao mesmo tempo. O ${it('imperfetto')} pinta a cena; o ${it("passato prossimo")} faz a trama andar.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "Ouça a história")}
      <p>Na linha do tempo da figura, os imperfetti são trechos (azul): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} estavam em andamento, sem começo nem fim à vista. Os passati prossimi são marcos (vermelho): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} aconteceram, um após o outro, dentro da cena.</p>
      <ul>
        <li><b>Imperfetto</b>: contexto, descrição, hora e clima (${it("era, faceva freddo")}), o que estava em andamento (${it('riempiva')}), o que costumava acontecer.</li>
        <li><b>Passato prossimo</b>: acontecimentos concluídos em sequência, sobretudo depois de ${it('all’improvviso')}.</li>
      </ul>
      <p>Uma nota regional: na narrativa escrita, e na fala cotidiana de boa parte do Sul (Sicília, Calábria), os mesmos acontecimentos são contados no ${it("passato remoto")}: ${it("suonò il campanello, mio zio aprì la porta")}. Você o lerá em textos literários; na sua própria fala e escrita, o passato prossimo está sempre certo para acontecimentos recentes.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Trechos e marcos",
  },
  {
    kicker: '2.7 · forming the past', title: "Formar o passado", sub: "festeggiare, e a escolha entre avere ou essere",
    body: `
      <p class="lede">O quadro conjuga um verbo regular nos dois tempos do passado, uma pessoa de cada vez.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>O passato prossimo tem duas palavras: um auxiliar no presente e um particípio passado (${it("-are → -ato, -ere → -uto, -ire → -ito")}). O auxiliar é a parte difícil:</p>
      <ul>
        <li>A maioria dos verbos leva ${it('avere')}: ${it("ho festeggiato, abbiamo mangiato")}.</li>
        <li>Verbos de movimento ou de mudança de estado, e verbos reflexivos, levam ${it('essere')}, e então o particípio concorda com o sujeito como um adjetivo: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>Particípios irregulares comuns: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}.</li>
      </ul>
      <p>Palavras que sinalizam cada tempo:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Os sinais ajudam, mas o sentido decide: ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Expressões idiomáticas", sub: "expressões que significam mais do que suas palavras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco expressões, uma de cada vez",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Uma coisa, três palavras", sub: "O italiano pela Itália e pela Suíça",
    body: `
      <p class="lede">O italiano é uma língua só, com vocabulários regionais. As fontes do exame vêm de todo o mundo de língua italiana, então a mesma coisa pode ter nomes diferentes em duas fontes de um mesmo conjunto.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>As linhas não são nítidas (Roma diz ${it('cocomero')} e Milão ${it('anguria')}, e ambas são entendidas em todo lugar), mas a palavra de um falante muitas vezes diz onde ele cresceu.</p>
      <p>O italiano suíço, no Ticino, tem palavras cotidianas próprias, muitas vezes moldadas pelo alemão e pelo francês:</p>
      <table class="data"><tr><th>Ticino</th><th>Itália</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>As palavras regionais não são erros: o CED pede que você entenda ‘uma variedade de falantes da língua-alvo’. Na sua própria escrita, use a palavra padrão e, quando não souber uma palavra, descreva-a (circunlocução, Capítulo 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Uma linha de cada vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escrever certo", sub: "acentos, apóstrofos, letras minúsculas",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Uma marca de cada vez",
  },
  {
    kicker: '2.11 · organization', title: "Um ensaio organizado", sub: "parágrafos e as palavras que os ligam",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Cinco parágrafos, distribuídos",
  },
  {
    kicker: '2.12 · integrating sources', title: "Tecer as fontes no texto", sub: "cada fonte ligada a uma afirmação",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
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
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Duas celebrações, ligadas linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A Itália e seus vizinhos em relevo de papel. O italiano é falado em toda a Itália e além de suas fronteiras; outras línguas ficam ao lado dele.", facts: () => [["línguas minoritárias protegidas na Itália", `${M.MINORITIES.length}`]] },
  general: { text: "Itália: o italiano é a língua nacional, ao lado de muitas línguas e dialetos regionais.", facts: () => [["línguas minoritárias (Lei 482/1999)", M.MINORITIES.join(', ')]] },
  partial: { text: "O italiano fora da Itália: língua nacional da Suíça (Ticino e vales dos Grisões), cooficial na Ístria (Eslovênia e Croácia).", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "Duas regiões da Itália com uma segunda língua oficial: alemão no Tirol do Sul, francês no Vale de Aosta.", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "Um falante e um ouvinte: a distância entre eles é o registro, definido por quem é o ouvinte.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "As formas de “você” no presente de parlare, prendere e essere.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Um artigo escrito para o Atlas, para estudantes de intercâmbio que chegam a Nápoles: sua primeira linha nomeia o seu leitor.", facts: () => [['audience', "Estudantes do Erasmus, tratados por tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dois pontos de vista de um relato em áudio escrito para o Atlas, e o ponto que têm em comum (o laço vermelho).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["eles concordam", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Azul: a colina e a sebe que escondem o horizonte; vermelho: o pensamento se afogando no infinito.`, facts: () => [['tone', "calmo, depois maravilhado, depois docemente rendido"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "Uma noite numa linha do tempo, a véspera da Befana.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "A cena, no imperfetto: o que estava acontecendo, sem começo nem fim à vista.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "Os acontecimentos, no passato prossimo: concluídos, em ordem.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Festeggiare no passato prossimo e no imperfetto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: palavra por palavra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Uma coisa, três palavras: o Norte, o Centro e o Sul da Itália.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Uma pergunta digitada às pressas, corrigida uma convenção por vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Os parágrafos de um ensaio, cada um aberto por um conectivo.", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "Três fontes, cada uma ligada à afirmação que sustenta e citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Uma comparação cultural: ${M.COMPARE.left} e ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};

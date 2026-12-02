// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "Ouvir", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (escrito em ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Língua e cultura", sub: "como uma língua carrega as pessoas que a falam",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "Como o alemão diz olá",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "Registro como distância", sub: "a mesma pergunta a quatro ouvintes",
    body: `
      <p class="lede">Registro é o quanto você é formal com alguém, e o alemão o embute no pronome e no verbo. A figura o desenha como distância.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>usado para</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} leva o mesmo verbo que ${de('sie')} (eles) e se escreve sempre com maiúscula: ${de("Kommen Sie?")} Serve para uma pessoa ou para muitas.</li>
        <li>Usar ${de('du')} é ${de('duzen')}; usar ${de("Sie")} é ${de('siezen')}. A troca é oferecida, não imposta: a pessoa mais velha ou de maior posição diz ${de("Wollen wir uns duzen?")}</li>
        <li>Os estudantes dizem ${de("Sie")} aos professores, com ${de("Herr")} ou ${de("Frau")} e o sobrenome: ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>O registro também é evidência quando você lê. Um texto que diz ${de('du')} ao leitor se dirige a jovens ou a pares; um que diz ${de("Sie")} (${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}) é formal, muitas vezes de uma empresa ou instituição. As questões sobre o público-alvo (${de("An wen richtet sich der Text?")}) costumam ser respondidas pela forma de <i>você</i>.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "Uma coisa, três palavras", sub: "O alemão na Alemanha, na Áustria e na Suíça",
    body: `
      <p class="lede">O alemão tem mais de um padrão. O alemão austríaco e o alemão padrão suíço são alemão escrito correto, com palavras próprias, e as fontes do exame vêm dos três países.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Na figura, uma palavra acende em vermelho onde difere da alemã (azul). Em Viena, o tomate costuma ser ${de("der Paradeiser")}; na Suíça, um pãozinho branco e macio é ${de("das Weggli")}. Na Suíça de língua alemã, as pessoas falam dialetos do alemão suíço (${de("Schweizerdeutsch")}) no dia a dia e escrevem em alemão padrão, que é também o que você ouve nos noticiários suíços.</p>
      <p>O mesmo pedido, em Viena e em Zurique (escrito para o Atlas):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>Palavras regionais não são erros: o CED pede que você entenda ‘uma variedade de falantes da língua-alvo’. Na sua própria escrita, escolha uma variedade e mantenha-se nela.</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Uma linha de cada vez",
  },
  {
    kicker: '2.3 · the intended audience', title: "Para quem é?", sub: "um artigo e um gráfico",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "A linha que nomeia seu leitor",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dois pontos de vista", sub: "um relatório em áudio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Ouça o relato", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Duas visões, um laço",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Tom em um poema", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões de tom perguntam o que a voz sente, e a evidência está tanto na forma quanto nas palavras.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "Ouça o poema")}
      <p>Goethe (1749–1832) escreveu estes oito versos em ${M.POEM.written}, na parede de uma cabana de madeira no Kickelhahn, uma colina perto de Ilmenau, na Turíngia; eles apareceram em suas obras reunidas sob o título ${de("Ein gleiches")} (<i>outro igual</i>), depois do seu primeiro ${de("Wandrers Nachtlied")}, e também são conhecidos por esse nome. Sobre todos os cumes há repouso; nas copas das árvores mal se sente uma brisa; os passarinhos calam-se na mata (azul na figura). Então o poema se volta para o leitor: ${de("Warte nur, balde / Ruhest du auch")}, é só esperar, logo você também descansará (vermelho).</p>
      <p>O tom é calmo e quieto, com algo mais por baixo: o repouso que vem pode ser o sono ou a morte. Os versos encolhem à medida que o mundo se aquieta, e a última palavra, ${de('auch')}, envolve o leitor nessa quietude. As grafias antigas são do próprio poema: ${de("Ueber")} por ${de("Über")}, ${de('spürest')} e ${de('ruhest')} por ${de('spürst')} e ${de('ruhst')}, ${de('balde')} por ${de('bald')}.</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "O mundo se aquieta, depois a virada",
  },
  {
    kicker: '2.6 · the Perfekt', title: "Falando do passado", sub: "a moldura da frase",
    body: `
      <p class="lede">O passado cotidiano do alemão falado é o ${de("Perfekt")}: um verbo auxiliar, ${de('haben')} ou ${de('sein')}, e um particípio passado. Onde eles ficam é o ponto.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>Na figura, o verbo no presente se dobra; o verbo auxiliar ocupa o seu lugar, em segundo na frase, e o particípio vai para o fim de tudo (os dois em vermelho). Juntos, fecham-se em torno de todo o resto como um colchete: as gramáticas alemãs o chamam de ${de("Satzklammer")}, a moldura da frase. Tudo o que você acrescenta (quando, onde, com quem) vai dentro dela: ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>Verbos regulares: ${de('ge-')} + radical + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}.</li>
        <li>Os verbos irregulares terminam em ${de('-en')}, muitas vezes com mudança de vogal: ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}.</li>
        <li>Sem ${de('ge-')} para verbos em ${de('-ieren')} ou com prefixo átono: ${de("telefoniert, besucht, verstanden")}. Um prefixo separável vai na frente dele: ${de("aufmachen → aufgemacht")}.</li>
      </ul>
      <p>O inglês junta o verbo inteiro (<i>we have bought</i>); o alemão mantém a frase aberta até a última palavra. Ouvindo, espere o particípio: ele diz o que aconteceu.</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "A moldura se fecha",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben ou sein", sub: "qual verbo auxiliar",
    body: `
      <p class="lede">A maioria dos verbos forma o ${de("Perfekt")} com ${de('haben')}. Um grupo menor, de verbos de deslocamento de um lugar a outro e de mudança de estado, usa ${de('sein')}.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: uma mudança de lugar (${de("Ich bin nach Graz gefahren")}) ou de estado (${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), e ${de('sein')} e ${de('bleiben')} em si: ${de("Wir sind zu Hause geblieben")}.</li>
        <li><b>${de('haben')}</b>: todo o resto, inclusive qualquer verbo com objeto direto: ${de("Ich habe das Auto gefahren")} (eu dirigi o carro) usa ${de('haben')}, porque o carro é o objeto.</li>
      </ul>
      <p>No sul da Alemanha, na Áustria e na Suíça, alguns verbos de posição usam ${de('sein')}: ${de("Ich bin gesessen")}, onde o norte diz ${de("Ich habe gesessen")}. Ambos são padrão em sua região.</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben e sein, pessoa por pessoa",
  },
  {
    kicker: '2.8 · narrating the past', title: "Passado escrito e falado", sub: "Präteritum na página, Perfekt na fala",
    body: `
      <p class="lede">O alemão tem um segundo tempo do passado, o ${de("Präteritum")} (${de("kaufte, fuhr, kam")}). Os dois não diferem em significado, como os dois passados do espanhol; diferem em registro.</p>
      <p>A figura conta uma noite duas vezes (escrito para o Atlas). Primeiro como uma narrativa escrita, no ${de("Präteritum")} (azul):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>Depois como você a contaria a um amigo, no ${de("Perfekt")} (vermelho):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "Ouça: a versão falada", 'de-AT')}
      <ul>
        <li><b>Narração escrita</b> (romances, reportagens, os textos literários do exame): sobretudo ${de("Präteritum")}.</li>
        <li><b>Fala</b>: sobretudo ${de("Perfekt")}, principalmente no sul, na Áustria e na Suíça; a versão falada acima é dublada da Áustria.</li>
        <li>Alguns verbos ficam no ${de("Präteritum")} mesmo na fala: ${de("war, hatte")} e os verbos modais (${de("konnte, musste, wollte")}). É por isso que a história falada ainda diz ${de('stand')}.</li>
      </ul>
      <p>Para o exame: reconheça o ${de("Präteritum")} ao ler e use o ${de("Perfekt")} ao falar. Na redação qualquer um dos dois é correto; mantenha um só.</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "Uma noite, contada duas vezes",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "Expressões idiomáticas", sub: "expressões que significam mais do que suas palavras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "Ouça: uma expressão idiomática em uso")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco expressões, uma de cada vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escrever certo", sub: "substantivos com maiúscula, ß e a vírgula antes de dass",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Uma marca de cada vez",
  },
  {
    kicker: '2.11 · integrating sources', title: "Tecer as fontes no texto", sub: "cada fonte ligada a uma afirmação",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fontes ligadas às afirmações",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "Uma comparação cultural", sub: "costumes e celebrações",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dois Natais, ligados linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa Central. O alemão é língua oficial na Alemanha, na Áustria, na Suíça, em Liechtenstein e em Luxemburgo, e também na Bélgica e no Tirol do Sul.", facts: () => [["regiões acesas", `${M.REGIONS.length}, e ${M.PINS.length} marcações`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): pequeno demais para as peças do mapa, então marcado na capital.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "Um falante e um ouvinte: a distância entre eles é o registro, definido por quem é o ouvinte.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "Uma coisa, as palavras de três países: Alemanha, Áustria e Suíça. Vermelho: uma palavra que difere da alemã.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Um artigo escrito para o Atlas, para jovens que começam um aprendizado profissional: sua primeira linha nomeia o leitor.", facts: () => [['audience', "novos aprendizes, tratados por du"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dois pontos de vista de um relato em áudio escrito para o Atlas, e o ponto que têm em comum (o laço vermelho).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["eles concordam", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Azul: o mundo aquietado; vermelho: a virada para o leitor.`, facts: () => [['tone', "calmo, quieto, com um toque de morte"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `O Perfekt com ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}: o verbo auxiliar em segundo, o particípio por último, o resto dentro da moldura.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "Haben e sein no presente: os dois verbos auxiliares do Perfekt.", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "Uma noite em uma linha do tempo, da chegada à batida na porta.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Os acontecimentos, nomeados no Präteritum escrito (azul), depois no Perfekt falado (vermelho).", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: palavra por palavra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: "Uma frase digitada às pressas, corrigida uma convenção de cada vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "Três fontes, cada uma ligada à afirmação que sustenta e citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Uma comparação cultural: ${M.COMPARE.left} e ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/pt/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globais", sub: "um rio, seis países e a redação argumentativa",
    body: `
      <p class="lede">A última unidade pergunta como as grandes questões do mundo (clima, transporte, história, política) chegam às comunidades de língua alemã e o que as pessoas fazem a respeito.</p>
      <p>Suas perguntas essenciais, como o CED as apresenta: ${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} e ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")} (Como os fenômenos globais afetam as regiões de língua alemã, e que papel os indivíduos podem ter para compreendê-los e responder a eles?)</p>
      <p>A figura segue uma coisa que cruza fronteiras: ${de("der Rhein")}, o Reno, passando por ${M.COUNTRIES} países.</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>O rio é, em si, um contexto global: água de geleiras alpinas, navios que levam mercadorias entre a Suíça e o mar, fronteiras traçadas ao longo dele. Os contextos recomendados da unidade são Comunicação Global, o Mundo Natural, História, Política e Planejamento, e Transporte.</p>
      <p>É também o fecho do curso: pratica todos os objetivos de aprendizagem interpretativos e todas as habilidades que a <b>Redação Argumentativa</b> avalia. A segunda metade deste capítulo constrói uma redação, das fontes até a versão final.</p>
    `,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "O Reno, dos Alpes ao mar",
  },
  {
    kicker: '6.1 · audio report', title: "Um relato em áudio, ouvido duas vezes", sub: "primeiro a ideia geral, depois os detalhes e a atitude",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>A ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} na figura): ${p.listen}. Anotações como ${p.notes.map(de).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Duas audições, dois tipos de anotações",
  },
  {
    kicker: '6.2 · article and chart', title: "Artigo e gráfico", sub: "uma ciclovia expressa, em palavras e em números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("stieg von 9 auf 21 Prozent")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "O bairro que a rota não alcançou",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Ligar duas fontes", sub: "uma afirmação no artigo, um número no gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmação ligada ao seu número",
  },
  {
    kicker: '6.4 · words in context', title: "Uma palavra que você não conhece", sub: "deixar que a frase e as partes da palavra a definam",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "As pistas em volta da palavra",
  },
  {
    kicker: '6.5 · real conditions', title: "Se acontece: wenn + presente", sub: "e para onde vão os verbos",
    body: `
      <p class="lede">Os argumentos funcionam com condições: se isto for feito, aquilo vai acontecer. Em alemão uma condição também move os verbos, e a figura mostra os dois movimentos.</p>
      <p>Parta de duas frases simples: ${de(R.plainDe)} Unidas com ${de('wenn')}:</p>
      <p>${de(R.de)} (${R.en})</p>
      <ul>
        <li><b>Na oração com wenn o verbo vai para o fim</b> (azul): ${de("wenn es morgen regnet")}. ${de("Wenn")} é uma conjunção subordinativa, como ${de("weil, dass, obwohl")}.</li>
        <li><b>A oração com wenn inteira conta então como o primeiro elemento</b> da frase, de modo que a oração principal começa com o verbo (vermelho), o verbo em segundo lugar: ${de("…, sagen wir den Ausflug ab")}, nunca ${de("…, wir sagen den Ausflug ab")}.</li>
        <li>O prefixo separável fica no fim: ${de('absagen')} → ${de("sagen … ab")}.</li>
      </ul>
      <p>Uma condição real, que pode acontecer, usa o presente nos dois lados (ou o futuro com ${de('werden')}, ou uma ordem): ${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} Numa redação, as condições reais fazem previsões que você pode defender.</p>
    `,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "Duas orações viram uma",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Se fosse assim: o Konjunktiv II", sub: "hätte, wäre, würde",
    body: `
      <p class="lede">Uma condição <b>hipotética</b>, que não é verdadeira agora ou é improvável, usa o Konjunktiv II: ${de('hätte')}, ${de('wäre')} ou ${de('würde')} + infinitivo.</p>
      <p>A alavanca transforma uma frase de real em hipotética; o verbo da condição muda, e no resultado ${de('würden')} ocupa o segundo lugar enquanto o infinitivo (vermelho) vai para o fim absoluto:</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>Os fatos não mudaram; mudou a visão do falante sobre eles. As formas a conhecer:</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Use ${de('wäre')} e ${de('hätte')} em vez de ${de("würde sein")} ou ${de("würde haben")}; para a maioria dos outros verbos, ${de('würde')} + infinitivo. Os verbos modais têm formas próprias: ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}.</p>
      <p>Uma condição sobre o passado que não aconteceu: ${de('hätte')} ou ${de('wäre')} + particípio passado: ${de(M.PAST.de)} (${M.PAST.en})</p>
      <p>Na redação, o Konjunktiv II é a forma natural de propor e de ser educado ao fazê-lo: ${de("Es wäre sinnvoll, …")}, ${de("Die Regierung sollte …")}, ${de("Man könnte …")}.</p>
    `,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Uma alavanca: real ou hipotética",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "O genitivo", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">O alemão tem quatro casos, e o genitivo é o que você vai ler muito mais do que ouvir. A escrita formal, e a redação, o esperam depois de algumas preposições.</p>
      <p>Na fala do dia a dia, muitos alemães dizem ${de("wegen dem Regen")} (dativo). Na escrita é ${de("wegen des Regens")}: genitivo. A figura vira cada expressão da fala para a escrita, com a peça do artigo (vermelho) levando o caso:</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>Os artigos no genitivo:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>Preposições com o genitivo: ${de('wegen')} (por causa de), ${de('trotz')} (apesar de), ${de('während')} (durante), ${de('statt')} (em vez de), ${de("innerhalb, außerhalb")} (dentro de, fora de), ${de('aufgrund')} (com base em).</li>
        <li>O genitivo também mostra posse: ${de("die Ufer des Rheins")} (as margens do Reno), ${de("die Zukunft der Städte")}.</li>
        <li>Os substantivos masculinos e neutros acrescentam ${de('-s')} (ou ${de('-es')} depois de s, ß, z: ${de("des Flusses")}).</li>
      </ul>
      <p>Na redação, um ou dois genitivos corretos (${de("trotz der hohen Kosten")}) mostram as estruturas variadas que a linha de controle da língua procura.</p>
    `,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "Dativo na fala, genitivo na escrita",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectores e o verbo", sub: "três tipos, três ordens de palavras",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "O conector move o verbo",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "O enunciado e 3 fontes", sub: "um Hörtext, um Artikel, uma Infografik",
    body: `
      <p class="lede">A Redação Argumentativa (15% da prova, 10 pontos, 55 minutos) apresenta uma pergunta e três fontes com pontos de vista diferentes, uma delas em áudio ouvido duas vezes. Você assume uma posição e a defende com as três.</p>
      <p>Um tema de prática completo, escrito para o Atlas no formato do CED (o trecho de teste e seus números são hipotéticos; que boa parte da Autobahn não tenha limite geral de velocidade, só uma recomendação de 130 km/h, é real):</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Ouvir o Quellenmaterial 1", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Leia as três antes de escolher um lado e note para que serve cada uma: o áudio dá vozes (um motorista, a polícia, um clube automobilístico), o artigo uma objeção, o gráfico os números que testam ambos.</p>
    `,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3 fontes, distribuídas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Ligar afirmações às fontes", sub: "toda fonte usada, toda afirmação sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmação ligada à sua evidência",
  },
  {
    kicker: '6.11 · organizing the essay', title: "O ensaio, parágrafo por parágrafo", sub: "um rascunho final comentado",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "5 parágrafos, dispostos",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Como o ensaio é avaliado", sub: `${M.TOTAL} pontos em cinco linhas`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5 linhas, 10 pontos",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Os 55 minutos", sub: "contagem regressiva, duas audições, planejar, escrever, revisar",
    body: `
      <p class="lede">Na prova, a redação tem ${M.MINUTES} minutos. Antes de o áudio tocar, aparece uma contagem regressiva de ${M.COUNTDOWN} minutos; as instruções dizem, em alemão, para ler as instruções, o tema e as fontes escritas enquanto você espera (${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}).</p>
      <p>A figura percorre um relógio ao longo de um plano sugerido (a divisão é do Atlas; só a contagem regressiva é do College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante a contagem regressiva, marque em cada fonte escrita um fato que você poderia usar e um que teria de rebater.</li>
        <li>Use as duas audições como a página da reportagem fez: primeiro a ideia geral, depois os detalhes e as atitudes dos falantes.</li>
        <li>Planeje no papel antes de escrever: a posição numa frase, três afirmações, uma fonte para cada uma, uma concessão.</li>
        <li>Escreva em alemão desde o início; traduzir do inglês gasta tempo e deixa a ordem das palavras do inglês para trás, com os verbos nos lugares errados.</li>
      </ul>
    `,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "O relógio ao longo do plano",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "Suíça (die Schweiz)", Austria: "Áustria (Österreich)", Germany: "Alemanha (Deutschland)", France: "França (Frankreich)", Netherlands: "Países Baixos (die Niederlande)" };
export const PLATES = {
  land: { text: "Europa central e ocidental em relevo de papel.", facts: () => [["países do Reno", `${M.COUNTRIES}`]] },
  rhine: { text: "O Reno, da nascente nos Alpes suíços, passando pelo Lago de Constança e pela fronteira franco-alemã, atravessando a Alemanha e os Países Baixos até o Mar do Norte.", facts: s => [["agora em", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["Suíça", "Áustria", "Alemanha", "França", "Países Baixos"].map(c => [`c${c}`, { text: `${NAME[c]}: um país do Reno.`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["países acesos", s.has.length ? s.has.join(', ') : "Liechtenstein, pequeno demais para as peças do mapa"]] }])),
  plays: { text: "A gravação numa faixa de tempo, tocada duas vezes: a primeira reprodução (azul) para a ideia geral, a segunda (vermelha) para os detalhes e a atitude.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reprodução" : 'first play']]; } },
  radio: { text: "A reportagem em áudio: uma aldeia de montanha cuja água de verão vinha de uma geleira (escrita para o Atlas, vozes suíças).", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "A parcela de viagens feitas de bicicleta em cada bairro, antes (papel) e depois (azul) da ciclovia expressa (hipotético).", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "A Südstadt: a rota não chega lá, então quase nada muda. A queixa do artigo, em um número.", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "A ciclovia expressa: larga, quase sem semáforos, dos bairros do norte até a estação central.", facts: () => [['length', "12 km"]] },
  ties: { text: "Cada afirmação do artigo ligada à linha do gráfico que a confirma.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Uma palavra desconhecida (vermelho) e suas pistas (azul): quanto tempo dura e o que causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "Uma condição real. Na oração com wenn o verbo vai para o fim; a oração ocupa o primeiro lugar, então a oração principal começa com o verbo.", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "A mesma frase, real ou hipotética: hätten na condição, würden em segundo lugar no resultado, o infinitivo por último.", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "A escolha de quem fala: tratar a condição como possível ou como não verdadeira.", facts: () => [['real', "wenn + presente"], ['hypothetical', "wenn + Konjunktiv II"]] },
  genitive: { text: "Uma preposição que pede o genitivo na escrita; o artigo leva o caso.", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "Duas frases, um conector trocado em cada uma. Deshalb ocupa o primeiro lugar, então o verbo vem logo depois; weil abre uma oração subordinada, então o verbo vai por último.", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "A pergunta do ensaio: assuma uma posição sobre ela.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "As 3 fontes: um relato em áudio (ouvido duas vezes), um artigo de opinião, um gráfico.", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "3 afirmações, cada uma ligada às fontes que a sustentam. Toda fonte usada pelo menos uma vez.", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "Os 5 parágrafos do ensaio, em ordem.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `As 5 linhas das diretrizes de correção, ${M.TOTAL} pontos ao todo.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Os ${M.MINUTES} minutos: a contagem regressiva de ${M.COUNTDOWN} minutos e depois um plano sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Onde está o relógio.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};

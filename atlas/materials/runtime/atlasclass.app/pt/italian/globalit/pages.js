// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globais", sub: "o mundo natural, a mudança e o ensaio argumentativo",
    body: `
      <p class="lede">A última unidade pergunta como as grandes questões do mundo (clima, transporte, história, políticas públicas) chegam às comunidades de língua italiana e o que as pessoas fazem a respeito.</p>
      <p>Suas perguntas essenciais: ${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} e ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")} (Como os fenômenos globais afetam as comunidades de língua italiana, e que papel têm os indivíduos em compreendê-los e responder a eles?)</p>
      <p>A figura marca seis lugares, cada um iluminado com o país que o abriga. Três são o mundo natural da Itália, um é compartilhado com a Suíça e dois ficam do outro lado do oceano, porque a história italiana é também uma história de partidas: na grande emigração, da década de 1870 até a Primeira Guerra Mundial, cerca de quatorze milhões de italianos partiram, muitos para a Argentina, o Brasil e os Estados Unidos.</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>Os contextos recomendados da unidade são Comunicação Global, o Mundo Natural, História, Políticas e Planejamento, e Transporte. É também o ponto culminante do curso: pratica todos os objetivos de aprendizagem interpretativos e todas as habilidades que o <b>Ensaio Argumentativo</b> avalia. A segunda metade deste capítulo constrói um ensaio, das fontes ao rascunho final.</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Seis lugares, em casa e no exterior",
  },
  {
    kicker: '6.1 · audio report', title: "Um relato em áudio, ouvido duas vezes", sub: "primeiro a ideia geral, depois os detalhes e a atitude",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>A ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} na figura): ${p.listen}. Anotações como ${p.notes.map(it).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Duas audições, dois tipos de anotações",
  },
  {
    kicker: '6.2 · article and chart', title: "Artigo e gráfico", sub: "um teleférico, em palavras e em números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "O bairro que o teleférico deixou de fora",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Ligar duas fontes", sub: "uma afirmação no artigo, um número no gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmação ligada ao seu número",
  },
  {
    kicker: '6.4 · words in context', title: "Uma palavra que você não conhece", sub: "deixar a frase defini-la",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "As pistas em volta da palavra",
  },
  {
    kicker: '6.5 · real conditions', title: "Se acontecer: se + presente", sub: "condições que podem se realizar",
    body: `
      <p class="lede">Os argumentos funcionam com condições: se isto for feito, aquilo se seguirá. O italiano marca a probabilidade da condição pelo tempo depois de ${it('se')} (${it("il periodo ipotetico")}).</p>
      <p>Uma condição <b>real</b>, que pode acontecer, leva o presente (ou o futuro) depois de ${it('se')}, e o futuro, uma ordem ou o presente no resultado: ${it(M.REAL.words.join(' '))} (${M.REAL.en}) Na figura, a condição (azul) sobe, e o resultado (vermelho) a segue.</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")} (futuro)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")} (ordem)</li>
        <li>${it("Se piove, il fiume cresce.")} (presente: o que sempre acontece)</li>
      </ul>
      <p>O italiano também pode pôr o futuro nos dois lados: ${it("Se pioverà, annulleremo la gita.")} O que nunca faz é pôr o condicional depois de ${it('se')}: ${it("se pioverebbe")} é um erro clássico. Num ensaio, as condições reais fazem previsões que você pode defender: ${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "A condição, depois o seu resultado",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Se fosse assim: se + imperfeito do subjuntivo", sub: "imaginar, propor, lamentar",
    body: `
      <p class="lede">Uma condição <b>hipotética</b>, que não é verdadeira agora ou é improvável, leva o imperfeito do subjuntivo (${it("congiuntivo imperfetto")}) depois de ${it('se')} e o condicional no resultado.</p>
      <p>A alavanca da figura faz uma frase passar de real a hipotética; a condição muda primeiro, depois o resultado:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Os fatos não mudaram; mudou a visão que o falante tem deles. A primeira frase trata mais ônibus como uma possibilidade real, a segunda como algo que a cidade não tem.</p>
      <p>Uma condição sobre o passado que não aconteceu leva o mais-que-perfeito do subjuntivo, e um condicional (presente ou passado) no resultado: ${it(M.PAST.it)} (${M.PAST.en})</p>
      <p>No ensaio, a hipótese é a maneira natural de propor: ${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} É também uma estrutura que a linha de controle da língua percebe.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Uma alavanca: real ou hipotética",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "O imperfeito do subjuntivo", sub: "uma regra para quase todos os verbos",
    body: `
      <p class="lede">O imperfeito do subjuntivo se constrói sobre o imperfetto, por isso tem pouquíssimos verbos irregulares próprios.</p>
      <p>Tome o radical do ${it('imperfetto')} (${it("parla-vo, ave-vo, dormi-vo")}) e acrescente ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}. O quadro ilumina uma pessoa de cada vez:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Os verbos com um radical longo no imperfetto o mantêm: ${it("fare → facevo → facessi")}, ${it("dire → dicevo → dicessi")}, ${it("bere → bevevo → bevessi")}. Os verdadeiros irregulares são poucos: ${it("essere → fossi")}, ${it("dare → dessi")}, ${it("stare → stessi")}.</p>
      <p>Onde aparece além de ${it('se')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Três verbos, uma pessoa de cada vez",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectivos", sub: "a palavra entre duas ideias",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "As mesmas orações, outra relação",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "O enunciado e 3 fontes", sub: "um áudio, um artigo, um gráfico",
    body: `
      <p class="lede">O Ensaio Argumentativo (15% do exame, 10 pontos, 55 minutos) apresenta uma pergunta e três fontes que adotam pontos de vista diferentes, uma delas em áudio ouvido duas vezes. Você assume uma posição e a defende com as três.</p>
      <p>Um enunciado completo de prática, no texto fixo do exame (CED p. 100), escrito para o Atlas (a cidade e seus números são hipotéticos). Fechar um centro histórico é uma questão italiana: a maioria das cidades italianas mantém uma ${it('ZTL')}, uma ${it("zona a traffico limitato")}, onde os carros particulares precisam de licença.</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Ouça a Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Leia as três antes de escolher um lado e anote para que serve cada uma: o áudio dá vozes (um lojista, médicos, moradores idosos), o artigo uma objeção, o gráfico os números que põem os dois à prova.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3 fontes, distribuídas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Ligar afirmações às fontes", sub: "toda fonte usada, toda afirmação sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmação ligada à sua evidência",
  },
  {
    kicker: '6.11 · organizing the essay', title: "O ensaio, parágrafo por parágrafo", sub: "um rascunho final comentado",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "5 parágrafos, dispostos",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Como o ensaio é avaliado", sub: `${M.TOTAL} pontos em cinco linhas`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5 linhas, 10 pontos",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Os 55 minutos", sub: "contagem regressiva, duas audições, planejar, escrever, revisar",
    body: `
      <p class="lede">No exame, o ensaio tem ${M.MINUTES} minutos. Antes de o áudio tocar, aparece uma contagem regressiva de ${M.COUNTDOWN} minutos: leia o enunciado e as duas fontes escritas enquanto espera.</p>
      <p>A figura leva um relógio por um plano sugerido (a divisão é do Atlas; só a contagem regressiva é do College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante a contagem regressiva, sublinhe em cada fonte escrita um fato que você poderia usar e um a que teria de responder.</li>
        <li>Use as duas audições como a página do relato fez: primeiro a ideia geral, depois os detalhes e as atitudes dos falantes.</li>
        <li>Planeje no papel antes de escrever: a posição numa frase, três afirmações, uma fonte para cada uma, uma concessão.</li>
        <li>Escreva em italiano desde o início; traduzir do inglês custa tempo e aparece na linha de controle da língua.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "O relógio ao longo do plano",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A Europa e as Américas em relevo de papel: a Itália e os países onde os emigrantes italianos se estabeleceram.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "A gravação numa faixa de tempo, tocada duas vezes: a primeira reprodução (azul) para a ideia geral, a segunda (vermelha) para os detalhes e a atitude.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reprodução" : 'first play']]; } },
  radio: { text: "O relato em áudio: Veneza, as marés altas e as barreiras do MOSE (escrito para o Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minutos de cada bairro até o centro, antes (papel) e depois (azul) do teleférico (hipotético).", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "O bairro sem estação: quase nenhuma mudança. A queixa do artigo, em um número.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "O teleférico: quatro estações ligando os bairros da encosta ao metrô.", facts: () => [['stations', '4']] },
  ties: { text: "Cada afirmação do artigo ligada à linha do gráfico que a confirma.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Uma palavra desconhecida (vermelho) e suas pistas (azul): quanto tempo dura e o que causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Uma condição real: se + presente, depois o futuro. Pode acontecer.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "A mesma frase, real ou hipotética: se + imperfeito do subjuntivo, depois o condicional.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "A escolha de quem fala: tratar a condição como possível ou como não verdadeira.", facts: () => [['real', "se + presente"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "O imperfeito do subjuntivo: o radical do imperfetto mais -ssi, -ssi, -sse, -ssimo, -ste, -ssero.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Um conectivo entre duas orações: mude-o e a relação muda.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "A pergunta do ensaio: assuma uma posição sobre ela.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "As 3 fontes: um relato em áudio (ouvido duas vezes), um artigo de opinião, um gráfico.", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "3 afirmações, cada uma ligada às fontes que a sustentam. Toda fonte usada pelo menos uma vez.", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "Os 5 parágrafos do ensaio, em ordem.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `As 5 linhas das diretrizes de correção, ${M.TOTAL} pontos ao todo.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Os ${M.MINUTES} minutos: a contagem regressiva de ${M.COUNTDOWN} minutos e depois um plano sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Onde está o relógio.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};

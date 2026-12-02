// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globais", sub: "o mundo natural, a mudança e o ensaio argumentativo",
    body: `
      <p class="lede">A última unidade pergunta como as grandes questões do mundo (clima, transporte, história, políticas públicas) chegam às comunidades hispânicas e o que as pessoas fazem a respeito.</p>
      <p>Suas perguntas essenciais: ${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} e ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")} (Como os fenômenos globais afetam as comunidades hispânicas, e que papel têm os indivíduos em compreendê-los e responder a eles?)</p>
      <p>A figura marca seis lugares do mundo natural, cada um iluminado com o país que o abriga:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>Os contextos recomendados da unidade são Comunicação Global, o Mundo Natural, História, Políticas Públicas e Planejamento, e Transporte. Ela também é o ponto culminante do curso: pratica todos os objetivos de aprendizagem interpretativos e todas as habilidades que a <b>Redação Argumentativa</b> avalia. A segunda metade deste capítulo constrói uma redação das fontes até o rascunho final.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Seis lugares, seis países",
  },
  {
    kicker: '6.1 · audio report', title: "Um relato em áudio, ouvido duas vezes", sub: "primeiro a ideia geral, depois os detalhes e a atitude",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>A ${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} na figura): ${p.listen}. Anotações como ${p.notes.map(es).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Duas audições, dois tipos de anotações",
  },
  {
    kicker: '6.2 · article and chart', title: "Artigo e gráfico", sub: "um teleférico, em palavras e em números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "O bairro que o teleférico deixou de fora",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Ligar duas fontes", sub: "uma afirmação no artigo, um número no gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmação ligada ao seu número",
  },
  {
    kicker: '6.4 · words in context', title: "Uma palavra que você não conhece", sub: "deixar a frase defini-la",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "As pistas em volta da palavra",
  },
  {
    kicker: '6.5 · real conditions', title: "Se acontecer: si + presente", sub: "condições que podem se realizar",
    body: `
      <p class="lede">Os argumentos funcionam por condições: se isto for feito, aquilo se seguirá. O espanhol marca a probabilidade da condição pelo tempo verbal depois de ${es('si')}.</p>
      <p>Uma condição <b>real</b>, que pode acontecer, leva o presente depois de ${es('si')} e o futuro (ou uma ordem, ou o presente) no resultado: ${es(M.REAL.words.join(' '))} (${M.REAL.en}) Na figura, a condição (azul) sobe, e o resultado (vermelho) vem depois dela.</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")} (futuro)</li>
        <li>${es("Si ves basura en la playa, recógela.")} (ordem)</li>
        <li>${es("Si llueve, el río crece.")} (presente: o que sempre acontece)</li>
      </ul>
      <p>Nunca o futuro nem o presente do subjuntivo logo depois de ${es('si')}: ${es("si lloverá")} e ${es("si llueva")} estão ambos errados. Numa redação, as condições reais fazem previsões que você pode defender: ${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "A condição, depois o seu resultado",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Se fosse assim: si + imperfeito do subjuntivo", sub: "imaginar, propor, lamentar",
    body: `
      <p class="lede">Uma condição <b>hipotética</b>, que não é verdade agora ou é improvável, leva o imperfeito do subjuntivo depois de ${es('si')} e o condicional no resultado.</p>
      <p>A alavanca da figura vira uma frase de real para hipotética; a condição muda primeiro, depois o resultado:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Os fatos não mudaram; mudou a visão do falante sobre eles. A primeira frase trata mais ônibus como uma possibilidade real, a segunda como algo que a cidade não tem.</p>
      <p>Uma condição sobre o passado que não aconteceu leva o mais-que-perfeito do subjuntivo e, em geral, o condicional composto: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>Na redação, o hipotético é a maneira natural de propor: ${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} É também uma estrutura que a linha de controle da língua nota.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Uma alavanca: real ou hipotética",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "O imperfeito do subjuntivo", sub: "uma regra para todos os verbos",
    body: `
      <p class="lede">O imperfeito do subjuntivo não tem verbos irregulares próprios: ele toma emprestadas as irregularidades do pretérito perfeito.</p>
      <p>Pegue a forma de ${es('ellos')} do pretérito perfeito, tire ${es('-ron')} e acrescente ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}. A forma de ${es('nosotros')} leva acento escrito. O quadro ilumina uma pessoa de cada vez:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Um segundo conjunto de terminações (${es("-se, -ses, -se, -semos, -seis, -sen")}: ${es("hablase, tuviese")}) significa o mesmo e é comum na Espanha e na escrita.</p>
      <p>Onde aparece além de ${es('si')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Três verbos, uma pessoa de cada vez",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectivos", sub: "a palavra entre duas ideias",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "As mesmas orações, outra relação",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "O enunciado e 3 fontes", sub: "um áudio, um artigo, um gráfico",
    body: `
      <p class="lede">A Redação Argumentativa (15% da prova, 10 pontos, 55 minutos) traz uma pergunta e três fontes com visões diferentes, uma delas em áudio ouvida duas vezes. Você assume uma posição e a defende com as três.</p>
      <p>Um enunciado completo de prática, escrito para o Atlas (a cidade e seus números são hipotéticos):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Ouça a Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Leia as três antes de escolher um lado e note para que serve cada uma: o áudio dá vozes (um comerciante, médicos, moradores mais velhos), o artigo uma objeção, o gráfico os números que testam as duas.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3 fontes, distribuídas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Ligar afirmações às fontes", sub: "toda fonte usada, toda afirmação sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmação ligada à sua evidência",
  },
  {
    kicker: '6.11 · organizing the essay', title: "O ensaio, parágrafo por parágrafo", sub: "um rascunho final comentado",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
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
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5 linhas, 10 pontos",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Os 55 minutos", sub: "contagem regressiva, duas audições, planejar, escrever, revisar",
    body: `
      <p class="lede">Na prova, a redação tem ${M.MINUTES} minutos. Antes de o áudio tocar, aparece uma contagem regressiva de ${M.COUNTDOWN} minutos: leia o enunciado e as duas fontes escritas enquanto espera.</p>
      <p>A figura leva um relógio por um plano sugerido (a divisão é do Atlas; só a contagem regressiva é do College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante a contagem regressiva, sublinhe em cada fonte escrita um fato que você poderia usar e um que teria de responder.</li>
        <li>Use as duas audições como a página da reportagem: primeiro a ideia geral, depois os detalhes e as atitudes dos falantes.</li>
        <li>Planeje no papel antes de escrever: a posição numa frase, três teses, uma fonte para cada uma, uma concessão.</li>
        <li>Escreva em espanhol desde o início; traduzir do inglês custa tempo e aparece na linha de controle da língua.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "O relógio ao longo do plano",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O mundo atlântico: Europa, África e Américas, em relevo de papel.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "A gravação numa faixa de tempo, tocada duas vezes: a primeira reprodução (azul) para a ideia geral, a segunda (vermelha) para os detalhes e a atitude.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reprodução" : 'first play']]; } },
  radio: { text: "A reportagem em áudio: um povoado cuja água vinha de uma geleira (escrita para o Atlas, vozes bolivianas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minutos de cada bairro até o centro, antes (papel) e depois (azul) do teleférico (hipotético).", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada: sem estação, então quase nenhuma mudança. A queixa do artigo, em um número.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "O teleférico: quatro estações ligando os bairros da encosta ao metrô.", facts: () => [['stations', '4']] },
  ties: { text: "Cada afirmação do artigo ligada à linha do gráfico que a confirma.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Uma palavra desconhecida (vermelho) e suas pistas (azul): quanto tempo dura e o que causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Uma condição real: si + presente, depois o futuro. Pode acontecer.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "A mesma frase, real ou hipotética: si + imperfeito do subjuntivo, depois o condicional.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "A escolha de quem fala: tratar a condição como possível ou como não verdadeira.", facts: () => [['real', "si + presente"], ['hypothetical', "si + imperfeito do subjuntivo"]] },
  conj: { text: "O imperfeito do subjuntivo: a forma ellos do pretérito perfeito, sem -ron, mais -ra.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Um conectivo entre duas orações: mude-o e a relação muda.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "A pergunta do ensaio: assuma uma posição sobre ela.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "As 3 fontes: um relato em áudio (ouvido duas vezes), um artigo de opinião, um gráfico.", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "3 afirmações, cada uma ligada às fontes que a sustentam. Toda fonte usada pelo menos uma vez.", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "Os 5 parágrafos do ensaio, em ordem.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `As 5 linhas das diretrizes de correção, ${M.TOTAL} pontos ao todo.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Os ${M.MINUTES} minutos: a contagem regressiva de ${M.COUNTDOWN} minutos e depois um plano sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Onde está o relógio.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};

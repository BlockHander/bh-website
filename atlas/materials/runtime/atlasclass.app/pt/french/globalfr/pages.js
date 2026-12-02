// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contextos globais", sub: "o mundo natural, a mudança e o ensaio argumentativo",
    body: `
      <p class="lede">A última unidade pergunta como as grandes questões do mundo (clima, energia, transporte, desastres, políticas) chegam às comunidades francófonas e o que as pessoas fazem a respeito.</p>
      <p>Suas perguntas essenciais: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")} e ${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")} (Como os fenômenos globais afetam as comunidades francófonas, e que papel têm os indivíduos em compreendê-los e responder a eles?)</p>
      <p>A figura marca 6 lugares, cada um aceso com a terra ao redor:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>Os contextos recomendados da unidade são Comunicação Global, o Mundo Natural, História, Políticas e Planejamento, e Transporte. É também o fecho do curso: pratica todos os objetivos de aprendizagem interpretativos e todas as habilidades que o <b>Ensaio Argumentativo</b> avalia. A segunda metade deste capítulo constrói um ensaio, das fontes até o rascunho final.</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "6 lugares, um mundo",
  },
  {
    kicker: '6.1 · audio report', title: "Um relato em áudio, ouvido duas vezes", sub: "primeiro a ideia geral, depois os detalhes e a atitude",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "Ouça o relato", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>A ${p.name}</b> (${i ? 'red' : 'blue'} na figura): ${p.listen}. Anotações como ${p.notes.map(fr).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Duas audições, dois tipos de anotações",
  },
  {
    kicker: '6.2 · article and chart', title: "Artigo e gráfico", sub: "uma linha de bonde, em palavras e em números",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "O bairro que o bonde não atendeu",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Ligar duas fontes", sub: "uma afirmação no artigo, um número no gráfico",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Cada afirmação ligada ao seu número",
  },
  {
    kicker: '6.4 · words in context', title: "Uma palavra que você não conhece", sub: "deixar a frase defini-la",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "As pistas em volta da palavra",
  },
  {
    kicker: '6.5 · real conditions', title: "Se acontece: si + présent", sub: "condições que podem se realizar",
    body: `
      <p class="lede">Os argumentos funcionam por condições: se isto for feito, aquilo vai acontecer. O francês marca a probabilidade da condição pelo tempo verbal depois de ${fr('si')}.</p>
      <p>Uma condição <b>real</b>, que pode acontecer, leva o presente depois de ${fr('si')}, e o futuro (ou uma ordem, ou o presente) no resultado: ${fr(M.REAL.words.join(' '))} (${M.REAL.en}) Na figura, a condição (azul) sobe e o resultado (vermelho) vem depois dela.</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")} (futur)</li>
        <li>${fr(M.SI[0].fr)} (impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")} (présent: o que sempre acontece)</li>
      </ul>
      <p>A regra que os falantes de inglês mais quebram: <b>nunca o futuro nem o condicional logo depois de ${fr('si')}</b>. ${fr("Si il pleuvra")} e ${fr("si il pleuvrait")} estão ambos errados (e ${fr("si il")} se elide para ${fr('s’il')}; ${fr("si elle")} não). O francês também não tem subjuntivo depois de ${fr('si')}. Num ensaio, as condições reais fazem previsões que você pode defender: ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "A condição, depois o seu resultado",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Se fosse assim: si + imparfait", sub: "imaginar e propor",
    body: `
      <p class="lede">Uma condição <b>hipotética</b>, que não é verdade agora ou é improvável, leva o <b>imparfait</b> depois de ${fr('si')} e o <b>conditionnel présent</b> no resultado. Nunca o condicional depois do próprio ${fr('si')}.</p>
      <p>A alavanca da figura vira uma frase de real para hipotética; primeiro muda a condição, depois o resultado:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Os fatos não mudaram; mudou a visão de quem fala sobre eles. A primeira frase trata ter mais ônibus como uma possibilidade real, a segunda como algo que a cidade não tem.</p>
      <ul>
        <li>O <b>imparfait</b>: a forma ${fr('nous')} do presente sem ${fr('-ons')}, mais ${fr("-ais, -ais, -ait, -ions, -iez, -aient")} (${fr("nous avons → j’avais")}; ${fr("nous finissons → je finissais")}). Só ${fr('être')} é irregular: ${fr('j’étais')}.</li>
        <li>O <b>conditionnel</b>: o radical do futuro mais as mesmas terminações (${fr("laisser → je laisserais")}; ${fr("avoir → j’aurais")}, ${fr("être → je serais")}, ${fr("faire → je ferais")}, ${fr("pouvoir → je pourrais")}).</li>
      </ul>
      <p>No ensaio, a hipótese é o modo natural de propor: ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} É também uma estrutura que a linha de controle da língua percebe.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Uma alavanca: real ou hipotética",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "Se tivesse sido assim: si + plus-que-parfait", sub: "o conditionnel passé, para o arrependimento e para a visão em retrospecto",
    body: `
      <p class="lede">Uma condição sobre o passado que não aconteceu leva o <b>plus-que-parfait</b> depois de ${fr('si')} e o <b>conditionnel passé</b> no resultado: ${fr(M.PAST.fr)} (${M.PAST.en})</p>
      <p>Os 3 padrões lado a lado:</p>
      <table class="data"><tr><th>condição</th><th>depois de si</th><th>no resultado</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>O conditionnel passé é ${fr('avoir')} ou ${fr('être')} no condicional, mais o particípio passado. Os verbos que usam ${fr('être')} no passé composé o usam aqui também, e o particípio deles concorda com o sujeito. O quadro acende uma pessoa por vez:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>O plus-que-parfait se forma do mesmo jeito, com o imparfait do auxiliar: ${fr("si nous avions su")}, ${fr("si elle était partie")}. A mistura é permitida quando uma causa passada tem um resultado no presente: ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "Dois verbos, uma pessoa por vez",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Conectivos", sub: "a palavra entre duas ideias",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "As mesmas orações, outra relação",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "O enunciado e 3 fontes", sub: "um áudio, um artigo, um gráfico",
    body: `
      <p class="lede">O Ensaio Argumentativo (15% da prova, 10 pontos, 55 minutos) apresenta uma pergunta e 3 fontes com pontos de vista diferentes, uma delas em áudio ouvido duas vezes. Você assume uma posição e a defende com as 3.</p>
      <p>As instruções começam do mesmo jeito todo ano: ${fr(M.INSTR)} Um enunciado de prática completo, escrito para o Atlas (a cidade e seus números são hipotéticos):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Ouça a Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Leia as 3 antes de escolher um lado e note para que serve cada uma: o áudio dá vozes (um padeiro, médicos, moradores mais velhos), o artigo uma objeção, o gráfico os números que testam as duas.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3 fontes, distribuídas",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Ligar afirmações às fontes", sub: "toda fonte usada, toda afirmação sustentada",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Cada afirmação ligada à sua evidência",
  },
  {
    kicker: '6.11 · organizing the essay', title: "O ensaio, parágrafo por parágrafo", sub: "um rascunho final comentado",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "5 parágrafos, dispostos",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Como o ensaio é avaliado", sub: `${M.TOTAL} pontos em cinco linhas`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5 linhas, 10 pontos",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Os 55 minutos", sub: "contagem regressiva, duas audições, planejar, escrever, revisar",
    body: `
      <p class="lede">Na prova, o ensaio tem ${M.MINUTES} minutos. Antes de o áudio tocar, aparece uma contagem regressiva de ${M.COUNTDOWN} minutos: leia o enunciado e as duas fontes escritas enquanto espera (${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}).</p>
      <p>A figura percorre um relógio ao longo de um plano sugerido (a divisão é do Atlas; só a contagem regressiva é do College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Durante a contagem regressiva, sublinhe em cada fonte escrita um fato que você poderia usar e um que você teria de responder.</li>
        <li>Use as duas audições como a página do relato: primeiro a ideia geral, depois os detalhes e as atitudes de quem fala.</li>
        <li>Planeje no papel antes de escrever: a posição em uma frase, 3 afirmações, uma fonte para cada, uma concessão.</li>
        <li>Escreva em francês desde o começo; traduzir do inglês custa tempo e aparece na linha de controle da língua.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "O relógio ao longo do plano",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O mundo atlântico: Europa, África e Américas, em relevo de papel.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "A gravação numa faixa de tempo, tocada duas vezes: a primeira reprodução (azul) para a ideia geral, a segunda (vermelha) para os detalhes e a atitude.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "segunda reprodução" : "primeira reprodução"]]; } },
  radio: { text: "O relato em áudio: um povoado do Sahel e sua horta (escrito para o Atlas, com vozes senegalesas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Minutos de cada bairro até o centro, antes (papel) e depois (azul) do bonde (hipotético).", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: sem estação, portanto quase nenhuma mudança. A queixa do artigo, em um número.", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} min`]]; } },
  tram: { text: "A linha de bonde, ligando os bairros do norte à estação ferroviária.", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "Cada afirmação do artigo ligada à linha do gráfico que a confirma.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Uma palavra desconhecida (vermelho) e suas pistas (azul): quanto tempo dura e o que causa.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Uma condição real: si + présent, depois o futur. Pode acontecer.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "A mesma frase, real ou hipotética: si + imparfait, depois o conditionnel.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "A escolha de quem fala: tratar a condição como possível ou como não verdadeira.", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "O conditionnel passé: avoir ou être no condicional, depois o particípio passado (com être, ele concorda).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "Um conectivo entre duas orações: mude-o e a relação muda.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "A pergunta do ensaio: assuma uma posição sobre ela.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "As 3 fontes: um relato em áudio (ouvido duas vezes), um artigo de opinião, um gráfico.", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "3 afirmações, cada uma ligada às fontes que a sustentam. Toda fonte usada pelo menos uma vez.", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "Os 5 parágrafos do ensaio, em ordem.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `As 5 linhas das diretrizes de correção, ${M.TOTAL} pontos ao todo.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `Os ${M.MINUTES} minutos: a contagem regressiva de ${M.COUNTDOWN} minutos e depois um plano sugerido.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Onde está o relógio.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};

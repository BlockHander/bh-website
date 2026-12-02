// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte e criatividade", sub: "o que uma comunidade faz e o que ela diz",
    body: `
      <p class="lede">A Unidade 3 pergunta como a arte molda a vida diária, como reflete e questiona as perspectivas de uma cultura e como registra a história.</p>
      <p>A figura marca cinco lugares do patrimônio artístico no mundo de língua espanhola:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Os contextos da unidade são arquitetura, patrimônio artístico, beleza e estética, moda e design, literatura e artes visuais e cênicas. Suas perguntas essenciais, no espanhol do CED: ${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} e ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>Esta unidade importa duas vezes. Suas habilidades de leitura (dados, tendências, como um texto é construído) atravessam toda a seção de múltipla escolha. E o projeto do curso do College Board para 2026–27 se apoia nela, com a música como lente: a Apresentação do Projeto que você faz no dia da prova é construída neste capítulo.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "Cinco lugares do patrimônio artístico",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Um instrumento como produto", sub: "o cajón, a peña e por que importam",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "Ouça: uma frase sobre o cajón")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Um instrumento apoiado em uma perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Lendo os dados", sub: "um gráfico e o relatório que fala dele",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Padrões e tendências", sub: "o que muda e quando vira",
    body: `
      <p class="lede">Uma tendência é a direção de muitos pontos de dados em conjunto. As questões de tendência perguntam para onde, quando virou e quanto.</p>
      <p>A figura mostra seis anos de visitantes de um museu da cidade, em milhares (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Leia como uma história com uma virada. Os visitantes caíram de ${T.v[0]} mil para ${T.v[lo]} mil em ${T.years[lo]} (vermelho), depois subiram todos os anos, passando do nível de ${T.years[0]} em ${T.years[up]}.</p>
      <p>O espanhol das tendências vale a pena ser aprendido como um conjunto:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")} (subir); ${es("disminuir, bajar, caer")} (cair); ${es("mantenerse estable")} (manter-se estável).</li>
        <li>${es("alcanzar su punto más alto / más bajo")} (atingir o pico / o fundo); ${es('superar')} (superar); ${es('recuperarse')} (recuperar-se).</li>
        <li>${es("el doble, la mitad, un tercio")}; ${es("en un 20 %")} (em 20%); ${es("de cada diez, siete")}.</li>
      </ul>
      <p>Uma escolha típica: ${es("El número de visitantes se recuperó y superó el nivel anterior.")} Verdadeiro aqui. Suas armadilhas: ${es("disminuyó de forma constante")} (caiu só uma vez) e ${es("se mantuvo estable")} (nunca aconteceu).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Uma queda, depois uma recuperação",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Como um artigo é construído", sub: "gancho, contexto, desenvolvimento, voz, conclusão",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada frase e sua função",
  },
  {
    kicker: '3.5 · literary text', title: "Um texto literário", sub: "Bécquer e a forma de um poema",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões perguntam o que significa e como é construído.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Por um olhar, um mundo; por um sorriso, um céu; por um beijo… não sei o que eu te daria por um beijo!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "Ouça o poema", 'lecture')}
      <p>A estrutura é uma <b>gradação</b>, desenhada na figura como degraus: cada verso oferece mais por um presente maior (um olhar, um mundo; um sorriso, um céu). Os dois primeiros versos são perfeitamente paralelos (azul). O terceiro começa igual e depois rompe (vermelho): não há preço grande o bastante para um beijo, e o poema o diz abandonando o próprio padrão.</p>
      <p>Questões sobre um poema como este:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} Paralelismo (${es('paralelismo')}).</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} Mostra um sentimento grande demais para o padrão.</li>
        <li>Vocabulário de literatura: ${es("el verso")} (verso), ${es("la estrofa")} (estrofe), ${es("el tono")}, ${es("la metáfora")}, ${es("la exclamación")}.</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Cada presente maior que o anterior",
  },
  {
    kicker: '3.6 · promotional material', title: "Um cartaz", sub: "título, detalhes e o chamado à ação",
    body: `
      <p class="lede">O material promocional é feito para levar você a fazer algo. Sua estrutura é quase sempre a mesma: um título que chama a atenção, detalhes que informam, um chamado à ação.</p>
      <p>Um cartaz escrito para o Atlas (o festival é hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>O título (azul) nomeia o evento; as linhas 3 a 5 são os fatos de que o leitor precisa (quando, onde, quanto custa, o que há para crianças); a linha ${M.POSTER.call + 1} (vermelho) é o chamado à ação: ${es(M.POSTER.lines[M.POSTER.call])} Note o ${es('tú')} informal (${es("¿Tocas…? ¡Inscríbete!")}): o cartaz fala com seus vizinhos como amigos.</p>
      <p>As perguntas sobre cartazes vão atrás do público (${es("¿A quién se dirige?")}: músicos e famílias do bairro), da finalidade, dos detalhes e da inferência: ${es("hasta completar el aforo")} (até encher) sugere que chegar cedo é sensato.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "O que o cartaz pede que você faça",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Unindo ideias com que", sub: "pronomes relativos como coesão",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("Frida Kahlo")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Duas frases viram uma",
  },
  {
    kicker: '3.8 · transitions', title: "Transições", sub: "palavras que dizem ao ouvinte para onde você vai",
    body: `
      <p class="lede">As transições são placas de sinalização: cada uma diz ao ouvinte como a ideia seguinte se relaciona com a anterior. O quadro as agrupa por função, uma linha de cada vez.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>Dois cuidados:</p>
      <ul>
        <li>${es("Aunque")} une orações dentro de uma frase (${es("Aunque es caro, vale la pena.")}); ${es("sin embargo")} começa uma nova depois de um ponto ou ponto e vírgula.</li>
        <li>${es("Ya que")} dá um motivo antes ou depois; ${es("por eso")} dá um resultado depois.</li>
      </ul>
      <p>Numa apresentação, acrescente as transições que estruturam uma fala: ${es("En primer lugar…")}, ${es("Otro factor importante es…")}, ${es("Por último…")}, ${es("Para concluir…")}. Faladas, elas fazem o que os parágrafos fazem no papel.</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "Ouça: transições em uma fala")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Transições, uma função por vez",
  },
  {
    kicker: '3.9 · comparisons', title: "Comparando", sub: "más, menos e tan … como",
    body: `
      <p class="lede">A comparação é a gramática de descrever arte: este edifício, aquele estilo, antes e agora.</p>
      <p>Na figura, a catedral (azul) muda de altura ao lado do museu, e a linha vermelha marca a altura do museu:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Desigualdade: ${es("más / menos + adjetivo + que")}. Igualdade: ${es("tan + adjetivo + como")}; com substantivos, ${es("tanto, tanta, tantos, tantas + substantivo + como")} (${es("tantos cuadros como")}).</li>
        <li>O superlativo: ${es("el / la / los / las + más + adjetivo + de")}: ${es("la obra más famosa del museo")}.</li>
        <li>Quatro formas irregulares: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}. (${es("Mayor")} e ${es('menor')} são para idade; para tamanho, ${es("más grande")}.)</li>
        <li>Com números, ${es("más de")}: ${es("más de cien cuadros")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Mais alto, tão alto, menos alto",
  },
  {
    kicker: '3.10 · register', title: "Registrador", sub: "um amigo ou uma banca de jurados",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `Ouça: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '3.11 · research strategies', title: "Pesquisando o projeto", sub: "das fontes aos fatores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Cada fonte ligada a um fator",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "A Apresentação do Projeto", sub: `${M.PRES.prep} minutos para preparar, ${M.PRES.talk} para falar`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "Ouça: uma abertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, na ordem em que são faladas",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Ritmo e entonação", sub: "como uma afirmação vira uma pergunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Ouça: a pergunta" : "Ouça: a afirmação")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "A altura da voz, sílaba por sílaba",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "O mundo de língua espanhola dos dois lados do Atlântico.", facts: () => [["lugares marcados", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.es}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Flamenco: a segunda barra mais baixa, que o relatório explica pela memória familiar.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte de áudio: uma repórter e um jovem ouvinte, escritos para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "O ano em que a tendência se quebra: o ponto mais baixo, depois do qual todo ano sobe.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de novo acima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Um artigo escrito para o Atlas, frase por frase: o que cada uma faz.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Bécquer, Rima XXIII: quatro versos, uma gradação e uma ruptura.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "A gradação: cada verso oferece mais. O terceiro e o quarto (vermelho) quebram o padrão: nenhum preço basta.", facts: s => [["linhas mostradas", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Um cartaz escrito para o Atlas: título, detalhes, chamado à ação.", facts: () => [["chamado à ação", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Uma frase com uma oração relativa: que substitui o sujeito repetido.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "A segunda frase. Seu sujeito repete o da primeira, então ela pode virar uma oração relativa.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Transições agrupadas por função.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "Um museu hipotético (à esquerda) e uma catedral (à direita).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "A altura do museu, levada adiante: acima dele, más alto; no mesmo nível, tan alto como; abaixo, menos alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "O registro como distância: tú para um amigo, ustedes (ou usted) para um painel.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `Pesquisa para um tema de prática: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `A apresentação em cinco partes: ${M.PRES.talk} minutos, pelo menos ${M.PRES.factors} fatores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "As mesmas palavras como afirmação e como pergunta: só a altura da voz na última sílaba muda.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};

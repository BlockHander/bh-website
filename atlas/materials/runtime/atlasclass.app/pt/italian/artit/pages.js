// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Ouvir") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte e criatividade", sub: "o que uma comunidade faz e o que ela diz",
    body: `
      <p class="lede">A Unidade 3 pergunta como a arte molda a vida cotidiana, como reflete e questiona as perspectivas de uma cultura, como as comunidades a valorizam e como ela registra a história.</p>
      <p>A figura marca seis lugares do patrimônio artístico na Itália e na Suíça italiana:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Os contextos da unidade são a arquitetura, o patrimônio artístico, a beleza e a estética, a moda e o design, a literatura e as artes visuais e cênicas. Suas perguntas essenciais, no italiano do CED: ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} e ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>Esta unidade conta duas vezes. Suas habilidades de leitura (dados, tendências, como um texto é construído) atravessam toda a seção de múltipla escolha. E suas habilidades de fala (registro, pesquisa, ritmo) são as que a Apresentação do Projeto avalia: o capítulo termina construindo uma.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "Seis lugares do patrimônio artístico",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Um instrumento como produto", sub: "o violino, a oficina e por que importam",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "Ouça: uma frase sobre Cremona")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Um instrumento apoiado em uma perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Lendo os dados", sub: "um gráfico e o relatório que fala dele",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "Ouça o relato", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "A barra de que o relato fala",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Padrões e tendências", sub: "o que muda e quando vira",
    body: `
      <p class="lede">Uma tendência é a direção de muitos pontos de dados em conjunto. As questões de tendência perguntam para que lado, quando virou e quanto.</p>
      <p>A figura mostra seis anos de visitantes de um museu municipal, em milhares (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Leia como uma história com uma virada. Os visitantes caíram de ${T.v[0]} mil para ${T.v[lo]} mil em ${T.years[lo]} (vermelho), depois subiram a cada ano, passando o nível de ${T.years[0]} em ${T.years[up]}.</p>
      <p>O italiano das tendências vale a pena aprender como um conjunto:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (subir); ${it("diminuire, scendere, calare")} (cair); ${it("rimanere stabile")} (manter-se estável).</li>
        <li>${it("raggiungere il punto più alto / più basso")} (atingir o pico / o fundo); ${it('superare')} (superar); ${it('riprendersi')} (recuperar-se).</li>
        <li>${it("il doppio, la metà, un terzo")}; ${it("del 20%")} (em 20%); ${it("sette su dieci")} (sete em dez).</li>
      </ul>
      <p>Uma escolha típica: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} Verdadeiro aqui. Suas armadilhas: ${it("è diminuito costantemente")} (caiu uma única vez) e ${it("è rimasto stabile")} (nunca aconteceu).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Uma queda, depois uma recuperação",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Como um artigo é construído", sub: "gancho, contexto, desenvolvimento, voz, conclusão",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada frase e sua função",
  },
  {
    kicker: '3.5 · literary text', title: "Um texto literário", sub: "Collodi e a forma de uma abertura",
    body: `
      <p class="lede">Texto Literário é um tipo de tarefa de leitura: um poema, um conto, uma cena. As questões perguntam o que significa e como é construído.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Era uma vez… ‘Um rei!’, dirão logo meus pequenos leitores. Não, crianças, vocês se enganaram. Era uma vez um pedaço de madeira. Não era uma madeira fina, só um tronco comum da pilha de lenha, desses que no inverno se põem nos fogões e nas lareiras para acender o fogo e aquecer os cômodos.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "Ouça a abertura", 'lecture')}
      <p>Carlo Collodi (pseudônimo de Carlo Lorenzini, de Florença) publicou <i>Pinocchio</i> como livro em 1883. Suas primeiras linhas são construídas como uma <b>reviravolta</b>, desenhada na figura como degraus: a fórmula dos contos de fadas ${it("C’era una volta")} cria uma expectativa (azul), os leitores imaginados a completam com um rei, e o narrador a derruba (vermelho): não um rei, um pedaço de madeira, e dos mais simples.</p>
      <p>Questões sobre uma passagem como esta:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} A abertura de um conto de fadas, com um rei.</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} Surpreende o leitor e faz do narrador uma voz brincalhona que fala direto com as crianças.</li>
        <li>Vocabulário da literatura: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (um verso), ${it("la strofa")} (estrofe).</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Uma expectativa e depois uma reviravolta",
  },
  {
    kicker: '3.6 · promotional material', title: "Um cartaz", sub: "título, detalhes e o chamado à ação",
    body: `
      <p class="lede">O material promocional é feito para levar você a fazer algo. Sua estrutura é quase sempre a mesma: um título que chama a atenção, detalhes que informam, um convite à ação.</p>
      <p>Um cartaz escrito para o Atlas (o festival é hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>O título (azul) nomeia o evento; as linhas 3 a 5 são os fatos de que o leitor precisa (quando, onde, quanto custa, o que há para crianças); a linha ${M.POSTER.call + 1} (vermelho) é o convite à ação: ${it(M.POSTER.lines[M.POSTER.call])} Repare no ${it('tu')} informal (${it("Suoni…? Iscriviti!")}): o cartaz fala com os vizinhos como com amigos.</p>
      <p>As questões sobre cartazes vão atrás do público (${it("A chi si rivolge?")}: músicos e famílias do bairro), da finalidade, dos detalhes e da inferência: ${it("fino a esaurimento posti")} (até acabarem as vagas) sugere que chegar cedo é prudente.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "O que o cartaz pede que você faça",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Unindo ideias com che", sub: "pronomes relativos como coesão",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("Artemisia Gentileschi")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Duas frases viram uma",
  },
  {
    kicker: '3.8 · transitions', title: "Transições", sub: "palavras que dizem ao ouvinte para onde você vai",
    body: `
      <p class="lede">As transições são sinalizações: cada uma diz ao ouvinte como a próxima ideia se relaciona com a anterior. O quadro as agrupa por função, uma linha de cada vez.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>Dois cuidados:</p>
      <ul>
        <li>${it("Anche se")} une orações dentro de uma frase (${it("Anche se è caro, ne vale la pena.")}); ${it('tuttavia')} costuma iniciar uma nova depois de um ponto final ou ponto e vírgula.</li>
        <li>${it("Poiché")} dá uma razão; ${it('perciò')} e ${it('quindi')} dão um resultado depois dela.</li>
      </ul>
      <p>Para uma apresentação, acrescente as transições que estruturam uma fala: ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}. Faladas, elas fazem o que os parágrafos fazem no papel.</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "Ouça: transições em uma fala")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Transições, uma função por vez",
  },
  {
    kicker: '3.9 · comparisons', title: "Comparando", sub: "più, meno e come",
    body: `
      <p class="lede">A comparação é a gramática de descrever arte: este edifício, aquele estilo, antes e agora.</p>
      <p>Na figura, a catedral (azul) muda de altura ao lado do museu, e a linha vermelha marca a altura do museu:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Desigualdade: ${it("più / meno + adjetivo + di")} antes de um substantivo ou pronome, que junta o artigo (${it("del duomo, della chiesa")}); ${it('che')} quando se comparam dois adjetivos, verbos ou locuções (${it("più bello che utile")}, ${it("più a Roma che a Milano")}).</li>
        <li>Igualdade: ${it('come')} ou ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}.</li>
        <li>O superlativo: ${it("il / la / i / le + più + adjetivo + di")}: ${it("l’opera più famosa del museo")}.</li>
        <li>Quatro formas irregulares ao lado das regulares: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. Para os advérbios, ${it("bene → meglio")}, ${it("male → peggio")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Mais alto, tão alto, menos alto",
  },
  {
    kicker: '3.10 · register', title: "Registrador", sub: "um amigo ou uma banca de jurados",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `Ouça: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "A diferença é o registro",
  },
  {
    kicker: '3.11 · research strategies', title: "Pesquisando o projeto", sub: "das fontes aos fatores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "Ouça: uma abertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, na ordem em que são faladas",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Ritmo e entonação", sub: "como uma afirmação vira uma pergunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Ouça: a pergunta" : "Ouça: a afirmação")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "A altura da voz, sílaba por sílaba",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A Itália e a Suíça italiana em relevo de papel.", facts: () => [["lugares marcados", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `O ${p.name.toLowerCase()} (${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Ópera: a penúltima barra mais baixa, que o relatório explica pela memória familiar.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "A fonte de áudio: uma repórter e um jovem ouvinte, escritos para o Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "O ano em que a tendência se quebra: o ponto mais baixo, depois do qual todo ano sobe.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de novo acima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Um artigo escrito para o Atlas, frase por frase: o que cada uma faz.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Collodi, a abertura de Pinocchio: uma fórmula de conto de fadas, uma suposição e uma reviravolta.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "expectativa e reviravolta"]] },
  climb: { text: "A reviravolta: duas linhas criam a expectativa de um rei (azul); as duas seguintes entregam um pedaço de madeira (vermelho).", facts: s => [["linhas mostradas", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Um cartaz escrito para o Atlas: título, detalhes, chamado à ação.", facts: () => [["chamado à ação", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Uma frase com oração relativa: che substitui o sujeito repetido.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "A segunda frase. Seu sujeito repete o da primeira, então ela pode virar uma oração relativa.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Transições agrupadas por função.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "Um museu hipotético (à esquerda) e uma catedral (à direita).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "A altura do museu transportada: acima dela, più alto; no mesmo nível, alto come; abaixo, meno alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "O registro como distância: tu para um amigo, um voi formal para uma banca.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `Pesquisa para um tema de prática: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `A apresentação em cinco partes: ${M.PRES.talk} minutos, pelo menos ${M.PRES.factors} fatores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "As mesmas palavras como afirmação e como pergunta: só a altura da voz na última sílaba muda.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};

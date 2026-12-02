// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>média diária de visitantes</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>antes do fechamento</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>durante o fechamento</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>variação</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>pts</th><th>evidência</th><th>comentário</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>quando</th><th>o quê</th><th>minutos</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O ensaio de síntese", sub: "Questão 1: seis fontes, sua posição",
    body: `
      <p class="lede">A Questão 1 entrega seis fontes sobre um mesmo debate e pede a sua posição sobre ele. As fontes são a sua evidência; o argumento tem de ser seu.</p>
      <p>A figura é a redação em miniatura. Seis fontes estão sobre a mesa como cartões de papel: quatro textos, um gráfico e uma imagem. Sua <b>posição</b> é o alfinete vermelho. Cada vez que você usa uma fonte para sustentá-la, um fio vai do cartão até o alfinete. A rubrica exige pelo menos ${E.minSources} fios, e exige que cada um seja amarrado com a sua própria explicação.</p>
      <p>A descrição da própria prova: seis fontes, ${E.visual} delas visuais, pelo menos uma delas quantitativa (um gráfico, um diagrama, uma tabela), com os textos de cerca de ${E.words} palavras cada. Você deve sintetizar material de pelo menos ${E.minSources} e desenvolver a sua própria posição. <b>Sintetizar</b>, nas palavras do CED, é “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>A questão vale ${E.points} pontos, avaliados em três linhas: linha A, a tese (0–1); linha B, evidência e comentário (0–4); linha C, sophistication (sofisticação) (0–1). As três redações juntas valem ${Math.round(100 * E.weight)}% da nota da prova.</p>
      <p>Este capítulo percorre um enunciado escrito pelo Atlas, da primeira leitura até uma redação completa, avaliada linha por linha: o enunciado, o relógio, a leitura e a classificação das fontes, uma tese, a evidência com comentário, a citação, uma linha de raciocínio, um gráfico, fontes que discordam e as três linhas da rubrica.</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "Seis fontes, uma posição",
  },
  {
    kicker: "Q1 · o enunciado", title: "O enunciado e sua redação fixa", sub: "dois espaços mudam; todo o resto é igual todo ano",
    body: `
      <p class="lede">Todo enunciado de síntese é montado sobre a mesma estrutura. Só duas partes mudam: a introdução do tema e o assunto específico sobre o qual você toma posição.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, redação fixa do enunciado da Questão 1")}
      <p>Os exemplos do próprio CED preenchem os espaços com desapropriação por interesse público (eminent domain) (“develops your position on ${M.TOPICS[0].subject}”) e bibliotecas públicas (“${M.TOPICS[1].subject}”). Abaixo da estrutura, o enunciado lista as mesmas quatro tarefas todo ano: uma tese com uma posição defensável; evidência de pelo menos três fontes, citadas como Source A, Source B e assim por diante, ou pela descrição entre parênteses; um comentário que explique como a evidência sustenta a sua linha de raciocínio; e gramática e pontuação adequadas.</p>
      <p>Como a estrutura nunca muda, leia-a uma vez agora e gaste seu tempo nos espaços. O segundo espaço é o seu trabalho: o que vier depois de “develops your position on” é o que a sua tese precisa responder. Aqui está o enunciado-exemplo do Atlas, que o resto do capítulo usa (ele e suas seis fontes são hipotéticos):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Enunciado-exemplo do Atlas")}
      <p>Repare no que “develops your position on whether towns should close their main streets to cars” pede: um sim, um não, ou um sim ou não condicional, argumentado. Não pede que você explique o debate.</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "A mesma estrutura, novos espaços",
  },
  {
    kicker: "Q1 · o relógio", title: "Quinze minutos para ler, quarenta para escrever", sub: "o período de leitura e um plano para a redação",
    body: `
      <p class="lede">A Seção II tem ${E.sectionMin / 60 | 0} horas e ${E.sectionMin % 60} minutos para três redações, e isso inclui um <b>período de leitura</b> de ${E.readingMin} minutos. O CED recomenda cerca de ${E.perEssay} minutos por redação.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} minutos: a seção é exatamente o período de leitura mais três redações. A síntese é a maior leitura da prova (quatro textos de cerca de ${E.words} palavras, um gráfico e uma imagem), então o período de leitura é a hora natural de ler as fontes dela. A figura percorre a seção como uma fita com um relógio, e o plano para a Questão 1 embaixo dela:</p>
      ${timeTable}
      <p>Este é um plano sugerido pelo Atlas, não uma regra; você administra seu próprio tempo entre as três redações. O que ele protege:</p>
      <ul>
        <li><b>Leia com um lápis.</b> Para cada fonte, anote sua afirmação (claim) em poucas palavras, sua posição diante do enunciado e uma frase ou um número que você poderia usar.</li>
        <li><b>Decida antes de escrever.</b> Cinco minutos para escolher uma posição e três razões poupam vinte minutos de uma redação que muda de ideia no meio.</li>
        <li><b>Releia pensando na rubrica.</b> Todo parágrafo de desenvolvimento citou uma fonte e a explicou? Pelo menos três fontes foram citadas por letra ou descrição?</li>
      </ul>
      <p>Se o tempo apertar, um parágrafo terminado e com comentário vale mais do que dois resumos a mais.</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "A seção num só relógio",
  },
  {
    kicker: "Q1 · lendo as fontes", title: "Seis fontes, lidas do começo", sub: "a linha introdutória: quem, onde e por quê",
    body: `
      <p class="lede">O enunciado manda você ler “the introductory information for each source.” É a primeira coisa a ler em cada fonte, e a mais subestimada.</p>
      <p>Cada fonte abre com uma linha que diz quem a escreveu ou fez, onde ela apareceu e quando. Essa linha é a sua evidência sobre a evidência. Na figura, cada cartão se ergue em sequência e sua linha introdutória é lida primeiro. As seis do Atlas (hipotéticas):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>Leia cada uma de modo retórico: quem está falando, com quem e com que interesse no resultado? O CED é direto sobre isso.</p>
      <ul>
        <li>Algumas fontes são mais confiáveis ou críveis do que outras. Um planejador que estudou muitas cidades (Source C) sabe mais do que a temporada de um lojista (Source A); mas um lojista conhece a própria loja melhor que ninguém.</li>
        <li>Os argumentos mais fortes reconhecem e admitem os <b>vieses e limitações</b> de suas fontes e os levam em conta. O escritório de turismo (Source E) quer que a cidade pareça boa e escolheu um sábado de verão; o Planning Office (Source B) conduziu o piloto sobre o qual está relatando.</li>
        <li>O grau em que uma fonte considera outras posições reflete seu <b>viés</b>. Okafor (Source A) nunca menciona os gastos dos visitantes; Lin (Source C) pesa vencedores e perdedores.</li>
      </ul>
      <p>O viés não é motivo para descartar uma fonte. É motivo para dizer o que ela pode e o que não pode mostrar, que é um tipo de comentário que a rubrica premia.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>A Source B é um gráfico; seus números estão na página sobre como ler uma fonte quantitativa.</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "Leia primeiro a linha de cima",
  },
  {
    kicker: "Q1 · classificando as fontes", title: "Apoiam, complicam, contestam", sub: "onde cada fonte está e de onde fala",
    body: `
      <p class="lede">Antes de tomar uma posição, classifique as fontes em relação a uma posição provisória. A evidência e as fontes vão apoiar, complementar ou contradizer uma tese.</p>
      <p>Experimente a posição “close Main Street.” Na figura, os seis cartões deslizam para três pilhas:</p>
      <table class="data"><tr><th>pilha</th><th>fontes</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>A pilha do meio é a mais rica. Lin (Source C) e Hale (Source D) não dizem sim nem não; dizem <i>sim, se</i>. Essas condições são onde uma redação encontra algo a dizer além de “é bom” ou “é ruim”.</p>
      <p>Uma <b>posição</b> e uma <b>perspectiva</b> são coisas diferentes. Okafor (Source A) e Abernathy (Source F) contestam o fechamento, mas de perspectivas diferentes: um lojista preocupado com as vendas e uma moradora que não conseguia chegar à rua. Fontes com a mesma posição podem lhe dar dois motivos diferentes e duas respostas diferentes.</p>
      <p>A classificação também testa a sua posição provisória. Se a pilha contra você for mais pesada do que esperava, mude: o CED observa que uma nova evidência pode exigir revisar a tese ou a linha de raciocínio. Uma redação que entra na conversa dialoga com as posições já defendidas, em vez de ignorar a pilha com a qual discorda.</p>
      <p>Não existe uma pilha correta de onde argumentar. Uma redação defensável pode argumentar a favor do fechamento, contra ele ou a favor do fechamento com condições, desde que as fontes lhe deem evidência.</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "Três pilhas",
  },
  {
    kicker: "Q1 · rubrica, linha A", title: "Tomar uma posição", sub: "Linha A, a tese: um ponto",
    body: `
      <p class="lede">A linha A dá um ponto por uma tese que “responds to the prompt with a thesis that presents a defensible position.” A maioria dos pontos perdidos aqui se perde de três maneiras.</p>
      <p>A figura testa três teses pretendidas para a mesma questão. Só uma faz o alfinete ficar de pé.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>As regras de decisão da rubrica dizem que uma resposta não ganha o ponto se:</p>
      <ul>
        <li>apenas repete o enunciado;</li>
        <li>não toma posição, ou a posição é vaga ou precisa ser inferida;</li>
        <li>fica em cima do muro ou resume os argumentos dos outros, mas não os do aluno (“some people say it’s good, some people say it’s bad”);</li>
        <li>enuncia um fato óbvio em vez de fazer uma afirmação (claim) que exija defesa (“Millbrook closed Main Street for one summer.”).</li>
      </ul>
      <p>Uma tese <b>defensável</b> é aquela com a qual um leitor razoável poderia discordar e para a qual as fontes dão ao menos uma evidência mínima. Você não precisa citar essa evidência na própria tese.</p>
      <p>As outras observações da rubrica, que vale conhecer exatamente:</p>
      <ul>
        <li>A tese pode ter mais de uma frase, se as frases estiverem próximas, e pode estar em qualquer ponto da resposta. Mesmo assim, ponha-a no fim do primeiro parágrafo, onde o leitor procura.</li>
        <li>Ela pode antecipar a linha de raciocínio, mas não precisa; uma tese não tem de listar os pontos que virão.</li>
        <li>O ponto é dado pela tese, quer o resto da redação a sustente ou não.</li>
      </ul>
      <p>Uma posição qualificada (“close it, but only once …”) continua sendo uma posição, e muitas vezes mais forte. Uma posição sem lado nenhum não é.</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "Um alfinete que fica de pé",
  },
  {
    kicker: "Q1 · evidência e comentário", title: "Evidência, não resumo", sub: "uma fonte só se sustenta quando você a liga à sua afirmação (claim)",
    body: `
      <p class="lede">Uma fonte não é um argumento. Ela vira evidência quando você explica o que ela mostra e por que isso sustenta a sua afirmação (claim). Essa explicação é o <b>comentário</b> (commentary).</p>
      <p>Na figura, o fio da Source B fica solto sob a afirmação caída: isso é um resumo. Então o comentário (o nó vermelho) o amarra, e a afirmação se sustenta. O CED: o uso eficaz da evidência usa o comentário para estabelecer uma relação lógica entre a evidência e a afirmação que ela sustenta. Os autores apresentam o material das fontes usando o comentário para integrá-lo à sua linha de raciocínio.</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "um rascunho de aluno, resumo (escrito para o Atlas)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "a mesma evidência com comentário (escrito para o Atlas)")}
      <p>A segunda versão faz três coisas que a primeira não faz:</p>
      <ul>
        <li>Ela abre com <b>a própria afirmação</b>, não com a fonte: o leitor sabe por que o número está ali.</li>
        <li>Ela escolhe o <b>detalhe específico</b> que importa (os dias úteis, a porcentagem) em vez de descrever o gráfico.</li>
        <li>Ela termina dizendo <b>o que a evidência significa</b> para o argumento.</li>
      </ul>
      <p>Um teste útil: cubra a frase da fonte. Se o que sobra não diz nada, o parágrafo é só resumo. A síntese, nas palavras do CED, exige consideração, explicação e integração dos argumentos dos outros ao próprio argumento.</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "O comentário amarra o fio",
  },
  {
    kicker: "Q1 · citação", title: "Citar as fontes", sub: "Source C, ou a descrição entre parênteses",
    body: `
      <p class="lede">Todo uso de uma fonte precisa de uma citação, quer você a cite entre aspas, a parafraseie ou a resuma. Quem escreve deve reconhecer as palavras, as ideias, as imagens e os outros trabalhos de terceiros.</p>
      <p>O enunciado permite duas formas: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” A descrição é o rótulo entre parênteses na lista de fontes, como (Lin article). Qualquer uma serve; escolha uma e mantenha-a.</p>
      <p>Três maneiras de trazer uma fonte, cada uma ainda citada (a figura passa por elas em ciclo):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>Cite entre aspas</b> quando as palavras exatas importam: uma expressão marcante, ou uma afirmação que você quer mostrar que a fonte realmente fez. Mantenha as citações curtas e encaixe-as na sua própria frase.</li>
        <li><b>Parafraseie</b> quando a ideia importa mais do que a redação. Ainda é a ideia da fonte: cite-a.</li>
        <li><b>Resuma</b> para apresentar uma fonte numa oração e depois gaste a frase com o que ela significa.</li>
      </ul>
      <p>Nomeie quem fala quando isso ajuda o argumento: “Okafor, who has sold hardware on Main Street for twenty-two years, …” transforma a linha introdutória em evidência de credibilidade. Citar uma imagem é igual: “the tourism office’s photograph (Source E) shows …”.</p>
      <p>A rubrica conta as fontes na linha B, então deixe visível cada uma que você usar. Uma paráfrase sem citação é uma fonte que o leitor não consegue contar.</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "Citar, parafrasear, resumir: sempre citar",
  },
  {
    kicker: "Q1 · linha de raciocínio", title: "Pelo menos três fontes, uma linha de raciocínio", sub: "afirmações que levam, passo a passo, à tese",
    body: `
      <p class="lede">A linha B premia uma <b>linha de raciocínio</b> (line of reasoning): uma sequência de afirmações, cada uma sustentada por evidência, que juntas levam à tese. Três fontes é o mínimo; a linha é o objetivo.</p>
      <p>Na figura, cada afirmação é uma pedra de travessia rumo à tese, e cada uma é sustentada por fios de duas fontes. A contagem de fontes chega a ${E.minSources} no meio do caminho; a linha só está pronta quando toda afirmação está sustentada. O plano da redação-exemplo:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Sources ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>Ao sintetizar, os autores se apoiam em argumentos de várias fontes, selecionam estrategicamente a informação mais relevante e combinam material de fontes adequado e específico como parte do próprio argumento. Isso significa:</p>
      <ul>
        <li><b>Organize por afirmação, não por fonte.</b> Um parágrafo por fonte (“Source A says … Source B says …”) é um passeio pelas fontes. Um parágrafo por afirmação, com duas fontes em diálogo, é síntese.</li>
        <li><b>Use as fontes juntas.</b> A segunda pedra da figura une uma fonte que contesta a posição (A) a uma que responde a ela (C). Fontes que concordam, discordam ou se qualificam no mesmo parágrafo são a síntese mais clara que existe.</li>
        <li><b>Ordene as afirmações.</b> O plano vai do argumento a favor do fechamento, ao seu custo, e às condições que respondem ao custo. Cada afirmação precisa da anterior.</li>
        <li><b>Use o que precisa.</b> Não é obrigatório usar as seis fontes. Três bem usadas valem mais do que seis mencionadas.</li>
      </ul>
      <p>As transições sustentam a linha: “More visitors do not mean every shop gains.” “The same is true of access.” Cada uma diz como a próxima afirmação se relaciona com a última.</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "Todas as pedras sustentadas",
  },
  {
    kicker: "Q1 · uma fonte quantitativa", title: "Lendo um gráfico", sub: "o que ele mede, o que mostra e o que não mostra",
    body: `
      <p class="lede">Pelo menos uma fonte é quantitativa: um gráfico, um diagrama ou uma tabela. Leia-a como você lê um texto: quem a fez, o que ela afirma e o que seus números podem e não podem sustentar.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>Leia em ordem:</p>
      <ul>
        <li><b>O título e o eixo.</b> Ele conta <i>visitors</i>, as pessoas na rua. Não mede vendas, nem quem estava gastando.</li>
        <li><b>A comparação.</b> Antes contra durante, para dias úteis e fins de semana separadamente.</li>
        <li><b>Faça a conta.</b> Dias úteis: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, que é ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}. Fins de semana: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, ou ${M.pct(M.CH_PCT[1])}. O ganho do fim de semana é maior em pessoas e em porcentagem, mas não é “double.”</li>
        <li><b>Os limites.</b> Um só verão, vindo do escritório que conduziu o piloto. O verão pode ser movimentado de qualquer jeito; o gráfico não tem uma rua de comparação.</li>
      </ul>
      <p>Depois use-o como evidência, com comentário, e mantenha a afirmação dentro do que ele mostra:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>Exagerar o que um gráfico mostra (“the closure doubled business”) é a forma mais comum de mal usá-lo. Uma afirmação pequena e correta é melhor evidência do que uma grande e errada.</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "Antes e durante",
  },
  {
    kicker: "Q1 · fontes que discordam", title: "Concessão e refutação", sub: "admita o que é verdade e responda ao resto com uma fonte",
    body: `
      <p class="lede">As fontes vão discordar, e as melhores redações usam isso. Os autores aumentam sua credibilidade quando refutam, rebatem ou concedem argumentos opostos e evidências contraditórias.</p>
      <p>O CED define os dois movimentos:</p>
      <ul>
        <li><b>Conceder</b> (concede) é aceitar como correta toda ou parte de uma afirmação concorrente, concordar que ela é correta em circunstâncias diferentes ou reconhecer os limites do seu próprio argumento.</li>
        <li><b>Refutar</b> (rebut) é oferecer uma perspectiva contrastante sobre um argumento e sua evidência, ou apresentar evidência alternativa que mostre que toda ou parte da afirmação concorrente é inválida.</li>
      </ul>
      <p>Na figura, a Source A empurra contra a sua afirmação e ela pende. Você concede uma parte (a cunha: <i>for most shops</i>), e a Source C reage. A afirmação se firma de novo, mais estreita e mais estável.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "escrito para o Atlas: conceder e depois refutar com uma fonte")}
      <p>Três coisas a notar:</p>
      <ul>
        <li>A concessão é <b>específica</b> e citada, não um vago “some may disagree.”</li>
        <li>A refutação usa <b>outra fonte</b>, de modo que as duas ficam em diálogo: síntese.</li>
        <li>A afirmação sai <b>qualificada</b>. Os argumentos fazem parte de um discurso em andamento, então os eficazes costumam evitar termos absolutos; modificadores como <i>most</i>, <i>often</i>, <i>only if</i> limitam uma afirmação ao que a evidência sustenta.</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "Conceder e depois refutar",
  },
  {
    kicker: "Q1 · rubrica, linha B", title: "Linha B, passo a passo", sub: "evidência e comentário: 0 a 4 pontos",
    body: `
      <p class="lede">A linha B vale quatro dos seis pontos. Cada degrau acima exige mais fontes e, sobretudo, um comentário melhor.</p>
      ${rowB}
      <p>A linha B avalia a redação inteira; aqui, um parágrafo escrito pelo Atlas sobe a escada para que você veja cada degrau. (Uma redação com erros que atrapalham a comunicação não pode ganhar o quarto ponto.)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: repete a tese; nenhuma fonte")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: duas fontes, resumidas")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: três fontes; uma explicação simplista, sem linha de raciocínio")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: evidência específica de três fontes para a afirmação; explica parte dela")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: toda evidência explicada, e o parágrafo leva à próxima afirmação")}
      <p>Do 3 para o 4 a evidência quase não muda; o comentário muda. O 3 termina numa generalização (“more customers for the town’s businesses”) que a própria Source C contradiz. O 4 explica cada detalhe e vira o parágrafo para a próxima afirmação.</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "Linha B, de 0 a 4",
  },
  {
    kicker: "Q1 · rubrica, linha C", title: "Sofisticação", sub: "Linha C: um ponto pela complexidade que faz parte do argumento",
    body: `
      <p class="lede">A linha C dá um ponto pela “sophistication of thought and/or a complex understanding of the rhetorical situation.” Ele é ganho pelo argumento como um todo, não por uma expressão.</p>
      <p>As regras de decisão da rubrica para a redação de síntese listam quatro maneiras de ganhá-lo:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>As duas primeiras são as mais confiáveis numa redação de síntese. Na figura, a posição fica entre duas fontes que puxam em sentidos opostos (mais visitantes, Source B; nenhum acesso, Source F), e o anel de um contexto mais amplo se alarga em volta delas: a questão de para quem serve uma rua pública.</p>
      <p>Uma resposta <i>não</i> ganha o ponto quando:</p>
      <ul>
        <li>tenta contextualizar, mas sobretudo com generalizações amplas (“Throughout history, people have always loved walking”);</li>
        <li>apenas insinua ou sugere outros argumentos;</li>
        <li>usa frases ou vocabulário complicados que não melhoram o argumento.</li>
      </ul>
      <p>E a observação da rubrica: o ponto só é dado se a sofisticação fizer parte do argumento do aluno, e não apenas uma expressão ou uma referência. Um “however” na conclusão não é um argumento matizado; uma posição construída a partir da tensão, e qualificada por ela em cada parágrafo, é.</p>
      <p>A falta de compreensão das complexidades de uma questão leva à simplificação excessiva. A sofisticação é o oposto: ver que os visitantes da Source B e a moradora da Source F são ambos reais e argumentar por uma rua que responda aos dois. É também <b>limitação</b>: dizer o que a sua melhor fonte não consegue provar.</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "A tensão, em contexto",
  },
  {
    kicker: "Q1 · uma redação completa", title: "Uma redação-exemplo, avaliada", sub: "O enunciado do Atlas, uma redação, linha por linha",
    body: `
      <p class="lede">Uma redação escrita pelo Atlas sobre o enunciado da Main Street, com cerca de 450 palavras, o tamanho que uma boa resposta de 40 minutos pode alcançar. Depois, a nota, linha por linha.</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "parágrafo 1")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "parágrafo 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "parágrafo 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "parágrafo 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "parágrafo 5")}
      <table class="data"><tr><th>linha</th><th>nota</th><th>por quê</th></tr>
        <tr><td>A tese</td><td>1 de 1</td><td>A frase sublinhada assume uma posição defensável e qualificada (fechar a rua, só com acesso) que as fontes sustentam e que um leitor poderia contestar. Não é uma repetição do enunciado nem um “some say.”</td></tr>
        <tr><td>B evidência e comentário</td><td>4 de 4</td><td>As seis fontes são citadas; o mínimo exigido é três. Cada parágrafo de desenvolvimento faz uma afirmação, dá evidência específica (números, expressões citadas) e a explica. As afirmações formam uma linha: as pessoas vêm; o ganho é desigual, mas corrigível; o acesso precisa estar embutido.</td></tr>
        <tr><td>C sophistication (sofisticação)</td><td>1 de 1</td><td>Explora a tensão entre as fontes do início ao fim (visitantes contra acesso, Okafor contra Lin), nomeia os limites da sua melhor evidência (quem fez as Sources B e E, e quando) e situa o debate numa questão mais ampla: para quem serve uma rua pública.</td></tr></table>
      <p>${M.EXAM.points} de ${M.EXAM.points}. Note o que ela não faz: não resume as fontes em ordem, não afirma mais do que o gráfico mostra e nunca deixa uma citação sem uma frase sobre o que ela significa.</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "Seis de seis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "As seis fontes do enunciado-exemplo do Atlas, todas hipotéticas: quatro textos, um gráfico (Source B) e uma imagem (Source E).", facts: () => [['texts', "A, C, D, F"], ['visual', "B (quantitativa), E"], ["cite pelo menos", `${E.minSources}`]] },
  pin: { text: "Sua posição: a afirmação que a redação defende. Toda evidência está ligada a ela.", facts: () => [["Linha A", "uma posição defensável, 1 ponto"]] },
  threads6: { text: "Um fio para cada fonte usada como evidência. As faixas mais altas da rubrica exigem evidência específica de pelo menos três.", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "A nota da redação-exemplo, um cubo por ponto.", facts: () => [["Linha A", "1 de 1"], ["Linha B", "4 de 4"], ["Linha C", "1 de 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "A redação fixa: a estrutura de todo enunciado de síntese, igual a cada ano.", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "Os dois espaços que mudam: a introdução do tema (azul) e o assunto específico que a sua posição deve responder (vermelho).", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `Seção II: ${E.sectionMin} minutos para três redações, incluindo um período de leitura de ${E.readingMin} minutos.`, facts: () => [["por redação", `cerca de ${E.perEssay} minutos (CED)`], ['weight', `${Math.round(100 * E.weight)}% da prova`]] },
  plan: { text: "Plano sugerido pelo Atlas para a Questão 1: ler no período de leitura, depois um plano curto, o desenvolvimento e uma releitura.", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "O relógio, percorrendo a seção.", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, lida a partir da sua linha introdutória (hipotética).`, facts: () => srcFacts(s) }])),
  reading: { text: "A linha introdutória: quem fez a fonte, onde ela apareceu e, portanto, que interesse pode ter.", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "Três pilhas diante de uma posição provisória: apoiam, complicam, contestam.", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "Uma posição provisória para classificar as fontes. Ela pode mudar depois da classificação.", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "As seis fontes, cada uma posta segundo sua postura. As Sources A e F compartilham uma posição a partir de perspectivas diferentes.", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "A pergunta do enunciado: se as cidades devem fechar suas ruas principais para os carros.", facts: () => [["responda-a", "sim, não, ou sim/não com condições"]] },
  thesis: { text: "A tese pretendida. Uma repetição do enunciado fica deitada; “some say, others say” oscila entre dois lugares; uma posição defensável fica de pé.", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Linha A", `${t.pts}`]]; } },
  srcB2: { text: "Source B, o gráfico do Planning Office, prestes a ser usado como evidência.", facts: () => srcFacts(S('B')) },
  claim: { text: "Sua afirmação (claim): um motivo para a sua posição. Ela só se sustenta quando a evidência está ligada a ela.", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "A evidência. Resumida sem comentário, fica solta: está perto da afirmação, mas não a sustenta.", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "ligada com comentário"]] },
  commentary: { text: "Comentário: sua explicação do que a evidência mostra e por que ela sustenta a afirmação.", facts: () => [['CED', "estabelece uma relação lógica entre evidência e afirmação"]] },
  sentence: { text: "Sua frase: suas próprias palavras carregam as da fonte.", facts: () => [['rule', "todo uso de uma fonte é citado"]] },
  borrowed: { text: "A parte vinda da fonte: uma citação direta (palavras exatas), uma paráfrase (a ideia dela nas suas palavras) ou um resumo (o ponto principal, comprimido).", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "A indicação da fonte: Source C, ou a descrição entre parênteses, (Lin article).", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "As seis fontes. Uma linha de raciocínio usa as de que precisa: pelo menos três.", facts: s => [["citadas até agora", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "A linha de raciocínio: três afirmações, cada uma levando à seguinte, cada uma sustentada por duas fontes.", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "A tese a que as afirmações levam.", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "Os fios de evidência, uma fonte de cada vez.", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (hipotético): ${C.title.toLowerCase()}, antes (azul) e durante (vermelho) o fechamento.`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "A diferença, durante menos antes, e como porcentagem do antes. Mede visitantes, não vendas.", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "Sua afirmação, testada por uma fonte que discorda.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "A Source A reage: um dono de loja de ferragens cujas vendas caíram durante o piloto.", facts: () => srcFacts(S('A')) },
  concede: { text: "A concessão: admita a parte que é verdadeira. A afirmação se estreita para a maioria das lojas, não todas.", facts: () => [['CED', "aceitar toda ou parte de uma afirmação concorrente"]] },
  rebut: { text: "A refutação: outra fonte (Lin, Source C) responde ao resto da objeção.", facts: () => [['CED', "evidência alternativa de que parte da afirmação é inválida"]] },
  stair: { text: "A linha B como uma escada: cada degrau uma faixa da rubrica.", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "Uma resposta, subindo à medida que sua evidência e seu comentário melhoram.", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "Uma tensão entre as fontes: mais visitantes (Source B) contra moradores que não conseguem chegar à rua (Source F).", facts: () => [["Percurso da linha C", M.ROWC[0]]] },
  pin3: { text: "Sua posição, mantida entre as duas fontes e qualificada por ambas.", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "O contexto mais amplo: o debate como parte de uma questão maior.", facts: () => [["Percurso da linha C", M.ROWC[1]]] },
};

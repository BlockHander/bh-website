// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "Capítulo 9 · IB Biology HL", title: "Origens das células e dos vírus", sub: "como a vida pode ter começado, e as partículas que não são bem vivas",
    body: `
      <p class="lede">Toda célula de hoje vem de outra célula. Então as primeiras células devem ter surgido de outro modo: a partir de química não viva, em uma Terra muito diferente, há cerca de quatro bilhões de anos.</p>
      <p>Ninguém viu isso acontecer, e nenhum experimento ainda produziu uma célula viva do zero. O que os biólogos podem fazer é testar cada etapa: as moléculas da vida podem se formar sem vida? Uma molécula pode se copiar? Membranas podem se formar sozinhas e manter essas moléculas juntas? A figura mostra o tipo de coisa que eles têm em mente: uma <b>protocélula</b>, uma bolha de membrana contendo RNA (vermelho), que cresce e se divide.</p>
      <p>A segunda metade do capítulo trata dos <b>vírus</b>: minúsculos, simples, não são células, incapazes de fazer qualquer coisa fora de um hospedeiro, e ainda assim estão entre as coisas mais numerosas e de evolução mais rápida da Terra.</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "Uma protocélula crescendo e se dividindo",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "A Terra primitiva", sub: "quatro bilhões e meio de anos como um só dia",
    body: `
      <p class="lede">A Terra se formou há ${M.EARTH} bilhões de anos. Comprima isso em um único dia, e as evidências dizem que a vida surgiu cedo, bem antes do café da manhã.</p>
      <table class="data">
        <tr><th>evento</th><th>bilhões de anos atrás</th><th>no relógio</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>A nossa própria espécie ocupa apenas os últimos ${f(M.LAST_SECONDS, 0)} segundos antes da meia-noite.</p>
      <p>A Terra jovem era hostil para os padrões de hoje: erupções vulcânicas e impactos de meteoritos frequentes, relâmpagos e uma atmosfera de dióxido de carbono, nitrogênio e vapor de água, provavelmente com um pouco de metano, amônia e hidrogênio, mas com <b>quase nenhum oxigênio livre</b>. Sem oxigênio, não havia camada de ozônio, então uma luz ultravioleta intensa chegava à superfície. Essas fontes de energia podiam impulsionar reações químicas que hoje não aconteceriam, e, sem oxigênio para decompô-las, as moléculas orgânicas produzidas podiam se acumular.</p>
      <p>Para uma primeira célula surgir, quatro coisas precisavam se reunir: moléculas que <b>catalisam</b> reações, moléculas que <b>se copiam</b>, estruturas que <b>se organizam sozinhas</b> e um <b>compartimento</b> para mantê-las juntas. As próximas páginas tratam de cada uma delas.</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "A história da Terra como um relógio de 24 horas",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "O experimento de Miller–Urey", sub: "as moléculas da vida sem vida",
    body: `
      <p class="lede">Em 1952, Stanley Miller e Harold Urey perguntaram se os blocos de construção da vida podiam se formar a partir de gases simples com uma fonte de energia. Podiam.</p>
      <ul>
        <li>A água foi fervida em um balão, o "oceano".</li>
        <li>O vapor se misturou com ${M.MU.gases.join(', ')}, uma suposição da atmosfera primitiva, sem oxigênio.</li>
        <li>Eletrodos produziam faíscas continuamente através dos gases, representando os relâmpagos.</li>
        <li>Um condensador resfriava a mistura, e o líquido que se acumulava voltava ao balão, de modo que o sistema circulou por uma semana.</li>
      </ul>
      <p>A água ficou marrom e, nela, havia <b>aminoácidos</b>, entre eles glicina e alanina, além de outros compostos orgânicos. Uma reanálise de 2008 de amostras que Miller havia guardado encontrou pelo menos ${M.MU_AMINO} aminoácidos diferentes.</p>
      <p><b>O que isso mostra</b>: moléculas orgânicas simples podem se formar a partir de inorgânicas com uma fonte de energia. <b>O que não mostra</b>: os geólogos hoje acham que a atmosfera primitiva era sobretudo dióxido de carbono e nitrogênio, o que dá rendimentos menores; e o experimento não explica como essas moléculas pequenas se juntaram em polímeros, nem como algo passou a se copiar. Moléculas orgânicas também chegam à Terra em meteoritos e podem ter se formado em fontes hidrotermais no fundo do mar.</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "O aparelho de Miller–Urey",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "O mundo de RNA", sub: "uma molécula que é ao mesmo tempo gene e enzima",
    body: `
      <p class="lede">Nas células de hoje, o DNA guarda informação e as proteínas catalisam, e cada um é necessário para produzir o outro. Qual veio primeiro? Talvez nenhum: o <b>RNA</b> pode fazer os dois trabalhos.</p>
      <ul>
        <li>O RNA guarda informação na sua sequência de bases, e essa sequência pode ser copiada por pareamento complementar de bases, A com U e G com C, como na figura.</li>
        <li>Alguns RNAs são catalisadores: as <b>ribozimas</b>. O núcleo de todo ribossomo, onde as ligações peptídicas são feitas, é RNA, não proteína.</li>
      </ul>
      <p>A hipótese do <b>mundo de RNA</b> diz que a vida primitiva usava RNA para as duas funções: moléculas de RNA que catalisavam a própria cópia. A seleção natural podia então agir sobre elas, já que os RNAs que se copiavam melhor se tornariam os mais comuns. O DNA, mais estável, e as proteínas, catalisadores melhores, teriam assumido depois.</p>
      <p><b>O problema da precisão.</b> Sem revisão, a cópia comete erros. Se um replicador primitivo cometesse um erro a cada ${1 / M.FID.err} bases, a chance de copiar perfeitamente um RNA de ${M.FID.length} bases é:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>apenas cerca de ${Math.round(M.P_PERFECT * 100)}%. Os erros limitam o tamanho que uma molécula autoduplicante pode ter e, portanto, quanta informação ela pode carregar.</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "Um molde de RNA sendo copiado",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Protocélulas", sub: "membranas que se organizam sozinhas",
    body: `
      <p class="lede">Uma célula precisa de uma fronteira. Os ácidos graxos formam uma sozinhos.</p>
      <p>Um ácido graxo é <b>anfipático</b>: tem uma cabeça hidrofílica e uma cauda hidrofóbica. Na água, as caudas se agrupam longe da água. Pequenos grupos formam <b>micelas</b>, bolas com as cabeças voltadas para fora; em concentrações maiores, formam <b>vesículas</b>, esferas ocas com uma parede de <b>bicamada</b>, com as caudas voltadas umas para as outras. Ninguém precisa construí-las: elas se organizam porque esse arranjo tem a menor energia.</p>
      <p>Experimentos com vesículas de ácidos graxos mostram que elas podem:</p>
      <ul>
        <li>deixar entrar moléculas pequenas, como nucleotídeos, mantendo polímeros de RNA dentro;</li>
        <li>crescer absorvendo mais ácidos graxos e se dividir quando esticadas ou agitadas;</li>
        <li>formar-se mais rápido sobre partículas de argila, que também ajudam os nucleotídeos de RNA a se unirem em cadeias.</li>
      </ul>
      <p>Um compartimento mantém um RNA junto com o que ele produz, de modo que um replicador melhor beneficia as próprias cópias: a seleção pode agir sobre o conjunto todo. Isso é uma <b>protocélula</b>.</p>
      <p><b>Membrana para dividir.</b> Quando uma vesícula esférica se divide em duas células-filhas com o mesmo volume total, cada uma tem metade do volume, então cada raio diminui por um fator de 2<sup>1/3</sup>. A área total de membrana necessária aumenta:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>portanto, ela precisa produzir cerca de ${Math.round((M.AREA_GAIN - 1) * 100)}% a mais de membrana antes de poder se dividir.</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "Uma micela e uma vesícula, em corte",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "LUCA", sub: "o último ancestral comum universal",
    body: `
      <p class="lede">Toda a vida de hoje compartilha características detalhadas demais para terem surgido separadamente, então toda ela descende de uma só população de células: o <b>LUCA</b>, o último ancestral comum universal.</p>
      <p>Compartilhado por toda célula viva:</p>
      <ul>
        <li>DNA como material genético, com genes copiados por pareamento complementar de bases;</li>
        <li>o mesmo código genético (com pouquíssimas variantes pequenas);</li>
        <li>ribossomos que traduzem o mRNA em proteínas a partir dos mesmos 20 aminoácidos;</li>
        <li>ATP como moeda de energia, produzido pela ATP sintase;</li>
        <li>uma membrana de lipídios em volta da célula.</li>
      </ul>
      <p>O LUCA não foi a primeira vida. Houve formas anteriores, e provavelmente outras linhagens vivas ao mesmo tempo, mas só os descendentes do LUCA sobreviveram. Comparando genes encontrados tanto em bactérias quanto em arqueias, um estudo de 2016 rastreou ${M.LUCA.families} famílias de proteínas até o LUCA. Elas sugerem que ele vivia sem oxigênio, usava gás hidrogênio e dióxido de carbono e tolerava calor: muito parecido com os micróbios encontrados hoje em <b>fontes hidrotermais</b> no fundo do mar profundo. As estimativas de quando ele viveu vão de cerca de ${M.LUCA.age[0]} a ${M.LUCA.age[1]} bilhões de anos atrás.</p>
      <p>A partir do LUCA, a árvore se divide em <b>bactérias</b> e <b>arqueias</b>; os <b>eucariontes</b> surgiram depois, da fusão de uma célula de arqueia com uma bactéria que se tornou a mitocôndria.</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "A árvore da vida a partir do LUCA",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "Evidências da vida primitiva", sub: "estromatólitos e vestígios químicos",
    body: `
      <p class="lede">A vida mais antiga não deixou ossos nem conchas. A evidência está na rocha: em estruturas que os micróbios construíram e na química do carbono que deixaram.</p>
      <p>Os <b>estromatólitos</b> são montes em camadas feitos por tapetes de micróbios, sobretudo cianobactérias. O tapete pegajoso retém sedimento; os micróbios crescem para cima através dele para alcançar a luz, e a camada de baixo vira pedra, de modo que o monte cresce camada por camada, como na figura. Os estromatólitos fósseis mais antigos amplamente aceitos, na Austrália Ocidental, têm cerca de ${M.EVENTS[3][1]} bilhões de anos. Os vivos ainda crescem hoje, em algumas baías muito salgadas.</p>
      <p>Os estromatólitos modernos crescem cerca de ${M.STROM.mm} mm por ano, então um monte de um metro de altura representa:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>Vestígios químicos.</b> As enzimas que fixam carbono absorvem o isótopo mais leve, o carbono-12, um pouco mais rápido que o carbono-13, de modo que o carbono que passou por seres vivos é enriquecido em carbono-12. Grafite com essa assinatura é encontrado em rochas de cerca de ${M.EVENTS[2][1]} bilhões de anos. Alguns pesquisadores afirmam que há minúsculos fósseis em forma de tubo em rochas de fontes hidrotermais que podem ser ainda mais antigos, mas essas descobertas são contestadas.</p>
      <p>Uma evidência tão antiga é sempre discutível: as rochas são aquecidas, comprimidas e alteradas, e processos não vivos podem imitar alguns desses sinais.</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "Um estromatólito crescendo",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Estrutura dos vírus", sub: "genes em uma capa de proteína",
    body: `
      <p class="lede">Um vírus não é uma célula. Fora de um hospedeiro, é uma partícula inerte; dentro de um, assume a maquinaria da célula para fazer cópias de si mesmo.</p>
      <p>Características comuns a todos os vírus:</p>
      <ul>
        <li><b>pequenos</b>: a maioria tem de 20 a 300 nm de diâmetro, muito menor que uma bactéria;</li>
        <li><b>material genético</b>: DNA ou RNA, nunca os dois, com poucos genes;</li>
        <li>um <b>capsídeo</b>, uma capa feita de muitas cópias de uma ou poucas proteínas (capsômeros);</li>
        <li>sem citoplasma, sem ribossomos e sem metabolismo: poucas ou nenhuma enzima própria;</li>
        <li>só se reproduzem dentro de uma célula hospedeira: são parasitas intracelulares <b>obrigatórios</b>.</li>
      </ul>
      <p>Alguns vírus também têm um <b>envelope</b>, uma camada de membrana retirada da célula hospedeira quando saem dela, cravejada de glicoproteínas virais que se ligam à próxima célula hospedeira. A figura mostra um vírus sem envelope (à esquerda) e um com envelope (à direita), abertos para mostrar o genoma dentro.</p>
      <table class="data">
        <tr><th>partícula</th><th>tamanho (nm)</th><th>cabe ao longo de uma E. coli (${big(M.ECOLI)} nm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "Dois vírus, em corte",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Diversidade dos vírus", sub: "muitas formas, muitos genomas",
    body: `
      <p class="lede">Além das características comuns, os vírus diferem em quase tudo: o material genético, a forma do capsídeo, a presença de envelope e o que infectam.</p>
      <table class="data">
        <tr><th>vírus</th><th>genoma</th><th>capsídeo</th><th>envelope</th><th>hospedeiros</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>Genoma</b>: DNA ou RNA, de fita simples ou dupla, em um único pedaço ou em vários. O vírus influenza carrega seus genes em 8 pedaços separados de RNA.</li>
        <li><b>Capsídeo</b>: helicoidal (um bastão ou espiral de proteína em volta do ácido nucleico), icosaédrico (20 faces triangulares) ou complexo, como os fagos com cabeça e cauda.</li>
        <li><b>Hospedeiros</b>: todo tipo de organismo tem vírus. Os que infectam bactérias são <b>bacteriófagos</b>.</li>
        <li>Alguns carregam uma enzima: o HIV traz a <b>transcriptase reversa</b>, que produz DNA a partir do seu RNA.</li>
      </ul>
      <p>Essa diversidade é uma das razões pelas quais a maioria dos biólogos pensa que os vírus não surgiram todos de uma só vez, a partir de um único ancestral, mas várias vezes.</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "Um vírus helicoidal, um icosaédrico e um complexo",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "O ciclo lítico", sub: "infectar, copiar, estourar",
    body: `
      <p class="lede">No ciclo <b>lítico</b>, um vírus entra em uma célula, usa-a para produzir novos vírus e a mata.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Um bacteriófago como o lambda ou o T4 se liga a receptores na parede celular da bactéria e injeta seu DNA; a capa de proteína fica do lado de fora. Os genes do fago assumem o comando: as enzimas, os ribossomos, o ATP e os nucleotídeos do hospedeiro passam a produzir DNA e proteínas do fago. Novos fagos são montados, e uma enzima do fago quebra a parede celular por dentro. A célula se rompe (sofre lise).</p>
      <p>Para o T4, à temperatura do corpo, o ciclo dura cerca de ${M.LYTIC.minutes} minutos, e cada célula libera cerca de ${M.LYTIC.burst} novos fagos (a figura mostra ${M.LYTIC.shown}). Cada um pode infectar outra célula, então, depois de três rodadas, um fago poderia gerar:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>em cerca de ${3 * M.LYTIC.minutes} minutos, e é por isso que um fago pode eliminar uma cultura de bactérias em uma tarde.</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "O ciclo lítico de um fago",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "O ciclo lisogênico", sub: "escondido no cromossomo do hospedeiro",
    body: `
      <p class="lede">Alguns fagos, como o lambda, têm uma segunda opção: em vez de matar a célula de imediato, eles passam a fazer parte dela.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Depois da injeção, o DNA do fago é cortado e unido ao cromossomo do hospedeiro em um ponto específico. Ali ele é um <b>prófago</b>: a maioria dos seus genes é desligada por uma proteína repressora que ele mesmo produz. Cada vez que a bactéria copia o cromossomo e se divide, o prófago é copiado também, de modo que, depois de n divisões, há 2<sup>n</sup> células que o carregam, sem que um único novo fago tenha sido produzido.</p>
      <p>Quando a célula é danificada, por exemplo por luz ultravioleta, o prófago é cortado de novo e entra no ciclo lítico: um fago abandonando um hospedeiro que talvez morresse de qualquer jeito.</p>
      <p>Os prófagos podem mudar seus hospedeiros. A toxina que faz o <i>Vibrio cholerae</i> causar cólera é codificada por genes de um prófago: as linhagens sem ele são inofensivas.</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "O ciclo lisogênico de um fago",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Origens dos vírus", sub: "três hipóteses",
    body: `
      <p class="lede">Os vírus não deixam fósseis, então sua origem é discutida a partir de seus genes e de sua estrutura. Há três ideias principais.</p>
      <ul>
        <li><b>Fuga</b> (progressiva): pedaços do DNA ou RNA de uma célula, como plasmídeos ou transposons, passaram a poder se mover entre células e ganharam uma capa de proteína.</li>
        <li><b>Redução</b> (regressiva): os vírus descendem de células pequenas que viviam como parasitas dentro de outras células e perderam os genes de que não precisavam mais. Os <b>vírus gigantes</b> apoiam isso para alguns grupos: o mimivírus tem cerca de ${M.MIMI.nm} nm de diâmetro com suas fibras, maior que algumas bactérias, com cerca de ${big(M.MIMI.genes)} genes, incluindo alguns para partes da maquinaria de produção de proteínas.</li>
        <li><b>Vírus primeiro</b>: os vírus descendem de moléculas autoduplicantes do mundo de RNA, mais antigas que as células.</li>
      </ul>
      <p>Dois fatos enquadram o debate. Os vírus usam o mesmo código genético que seus hospedeiros e dependem dos ribossomos do hospedeiro, o que sugere que, como os conhecemos, eles evoluíram junto com as células ou depois delas. E os vírus são tão diversos, com quase nenhum gene em comum entre todos eles, que provavelmente surgiram mais de uma vez: grupos diferentes podem ter origens diferentes.</p>
      <p>O que eles têm em comum é <b>convergente</b>: o mesmo modo de vida, como pequenos parasitas obrigatórios, alcançado a partir de pontos de partida diferentes.</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "Fuga, redução e vírus primeiro",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "Evolução rápida nos vírus", sub: "influenza e HIV",
    body: `
      <p class="lede">Os vírus evoluem mais rápido do que qualquer outra coisa que conhecemos, por três razões: populações enormes, gerações curtíssimas e altas taxas de mutação, já que os vírus de RNA copiam seus genes sem revisão.</p>
      <p><b>HIV.</b> Sua transcriptase reversa comete cerca de ${f(M.HIVR.rate * 1e5, 0)} erros a cada 100,000 nucleotídeos copiados. Com um genoma de cerca de ${big(M.HIVR.genome)} nucleotídeos:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>Uma infecção não tratada produz cerca de 10<sup>10</sup> novos vírus por dia, de modo que cerca de ${big(M.PER_SITE)} deles carregam uma alteração em uma posição qualquer. Mutantes que resistem a um medicamento, ou escapam dos anticorpos da pessoa, aparecem em poucos dias. É por isso que o HIV é tratado com uma combinação de medicamentos ao mesmo tempo: um vírus precisaria de várias mutações raras juntas para resistir a todos.</p>
      <p><b>Influenza.</b> Pequenas mutações nos genes das proteínas de superfície hemaglutinina e neuraminidase mudam os antígenos aos poucos (<b>deriva antigênica</b>), de modo que as células de memória de infecções ou vacinas anteriores reconhecem pior as novas linhagens. A figura mostra uma nova variante se espalhando por uma população ao escapar da imunidade. A vacina é atualizada todo ano. De vez em quando, duas linhagens infectam a mesma célula, por exemplo em um porco, e trocam pedaços inteiros de RNA (<b>mudança antigênica</b>), dando um vírus com uma superfície à qual quase ninguém é imune: a causa de pandemias de gripe como as de 1957, 1968 e 2009.</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "Uma nova variante de antígeno se espalhando",
  },
];

export const PLATES = {
  protocell: { text: "Uma protocélula: uma membrana que se organizou sozinha em volta de moléculas capazes de se copiar. Ela cresce absorvendo ácidos graxos e se divide.", facts: () => [["membrana necessária para dividir", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "RNA: guarda informação na sua sequência de bases, e alguns RNAs catalisam reações, inclusive a cópia de RNA.", facts: () => [] },
  dial: { text: `Toda a história da Terra, ${M.EARTH} bilhões de anos, desenhada como um dia de 24 horas.`, facts: s => [["bilhões de anos atrás", f(age(s), 2)], ["hora no relógio", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "Eventos da história da Terra, colocados no seu horário no relógio.", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "As evidências mais antigas de vida: vestígios químicos e depois estromatólitos. Ambos caem no primeiro quarto do dia.", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "O ponteiro do relógio: agora percorrendo da formação da Terra até hoje.", facts: s => [["bilhões de anos atrás", f(age(s), 2)], ["hora no relógio", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "Água em ebulição, o \"oceano\": fornece vapor de água, e os produtos são levados de volta a ele.", facts: () => [] },
  sparkflask: { text: "Os gases, a \"atmosfera\": metano, amônia, hidrogênio e vapor de água, sem oxigênio.", facts: () => [] },
  spark: { text: "Faíscas elétricas, representando os relâmpagos: a energia que rompe ligações para que novas se formem.", facts: () => [] },
  tubes: { text: "Tubos de vidro: o aparelho é lacrado, então tudo o que foi encontrado veio dos materiais iniciais.", facts: () => [] },
  condenser: { text: "O condensador: a água fria resfria o vapor para que ele condense, como chuva.", facts: () => [] },
  trap: { text: "Os produtos: aminoácidos e outras moléculas orgânicas, acumulando-se ao longo dos dias do experimento.", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["aminoácidos (reanálise de 2008)", `pelo menos ${M.MU_AMINO}`]] },
  flow: { text: "Circulação: azul, os gases e o vapor; vermelho, depois das faíscas, as novas moléculas orgânicas.", facts: () => [] },
  template: { text: "A fita molde: uma sequência de bases. Cada base se pareia com um parceiro: A com U, G com C.", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "A cópia, construída um nucleotídeo por vez por pareamento complementar de bases. Ela é o complemento do molde, não uma duplicata.", facts: s => [["nucleotídeos adicionados", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "Uma ribozima: um RNA dobrado que age como enzima. Aqui ela une os novos nucleotídeos.", facts: () => [] },
  micelle: { text: "Uma micela: uma única camada de ácidos graxos enrolada em uma bola, com as cabeças para fora e as caudas escondidas dentro.", facts: () => [] },
  bilayer: { text: "Uma vesícula: uma bicamada de ácidos graxos envolvendo água. Ela se forma sozinha na água.", facts: () => [] },
  freefa: { text: "Ácidos graxos livres: entram e saem da membrana; uma vesícula cresce quando entram mais do que saem.", facts: () => [] },
  inside: { text: "Dentro da vesícula: o RNA é grande demais para vazar, mas os nucleotídeos conseguem atravessar a membrana permeável de ácidos graxos.", facts: () => [] },
  luca: { text: "LUCA: o último ancestral comum universal de toda a vida de hoje. Não foi a primeira vida, mas é o último ancestral que todos os seres vivos compartilham.", facts: () => [["famílias de proteínas rastreadas até ele", `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} bilhões de anos atrás (estimativas)`]] },
  bacteria: { text: "Bactérias: procariontes; um dos dois ramos a partir do LUCA.", facts: () => [] },
  archaea: { text: "Arqueias: procariontes, o outro ramo. Os eucariontes surgiram de dentro delas.", facts: () => [] },
  eukarya: { text: "Eucariontes: de uma célula de arqueia que englobou uma bactéria, a qual se tornou a mitocôndria.", facts: () => [] },
  mat: { text: "O tapete microbiano: as cianobactérias crescem em direção à luz e retêm sedimento.", facts: () => [['growth', `cerca de ${M.STROM.mm} mm por ano`]] },
  layers: { text: "Camadas: cada uma já foi a superfície, depois foi soterrada e virou pedra.", facts: () => [["1 m leva", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "Grãos de sedimento se depositando sobre o tapete pegajoso.", facts: () => [] },
  rock: { text: "Rocha mais antiga abaixo.", facts: () => [] },
  capsid: { text: "O capsídeo: uma capa de muitas subunidades de proteína idênticas (capsômeros), muitas vezes em arranjo icosaédrico.", facts: () => [] },
  genome: { text: "O genoma: DNA ou RNA, nunca os dois, com de alguns genes a algumas centenas.", facts: () => [] },
  envelope: { text: "O envelope: membrana retirada do hospedeiro quando o vírus saiu, com proteínas virais nela.", facts: () => [] },
  spikes: { text: "Proteínas espiculares: glicoproteínas que se ligam a receptores das células hospedeiras. São os antígenos que os anticorpos atacam.", facts: () => [] },
  scalebar: { text: "A escala: a maioria dos vírus tem de 20 a 300 nm de diâmetro, bem abaixo da resolução de um microscópio óptico.", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "Vírus do mosaico do tabaco: um bastão de capsômeros em hélice em volta de RNA de fita simples. Infecta plantas.", facts: () => [['length', "300 nm"]] },
  adeno: { text: "Adenovírus: um capsídeo icosaédrico com fibras nos vértices; DNA de fita dupla. Causa resfriados.", facts: () => [['size', "90 nm"]] },
  t4: { text: "Fago T4: uma cabeça com DNA sobre uma cauda que o injeta na E. coli. Sem envelope.", facts: () => [['size', "200 nm com cauda"]] },
  host: { text: "A bactéria hospedeira: seu cromossomo é degradado e sua maquinaria produz as partes dos fagos.", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "O fago infectante: liga-se à parede e injeta seu DNA; sua capa fica do lado de fora.", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "DNA do fago, copiado muitas vezes pelas enzimas do hospedeiro.", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "Novos fagos, montados dentro da célula e liberados quando ela se rompe.", facts: s => [['now', M.lyticStep(s.c)], ["por célula", `about ${M.LYTIC.burst}`], ['cycle', `cerca de ${M.LYTIC.minutes} min`]] },
  lcell: { text: "A bactéria hospedeira: cresce e se divide normalmente, carregando o prófago.", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "O prófago: DNA do fago incorporado ao cromossomo do hospedeiro, copiado a cada divisão da célula.", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "O fago: injeta seu DNA, que se une ao cromossomo em vez de assumir a célula.", facts: () => [] },
  escape: { text: "Fuga: um pedaço do material genético de uma célula sai dela e ganha uma capa de proteína.", facts: () => [] },
  giant: { text: "Um vírus gigante: do tamanho de uma bactéria pequena, com genes para parte da maquinaria de produção de proteínas. Evidência da redução.", facts: () => [['size', `cerca de ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "Mycoplasma, uma das menores bactérias, em escala ao lado do vírus gigante.", facts: () => [['size', "cerca de 300 nm"]] },
  rnafirst: { text: "Vírus primeiro: RNAs autoduplicantes de antes das células, que depois se tornaram parasitas delas.", facts: () => [] },
  oldvar: { text: "Partículas virais com o antígeno de superfície antigo: as células de memória das pessoas as reconhecem, então elas se espalham menos.", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "Partículas virais com um antígeno novo, vindo de poucas mutações: elas escapam da imunidade existente e se espalham.", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "A parcela da população com a nova variante, por geração (ilustrativo).", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["trabalhadores <i>L</i>", ...W.map(r => r.L)], [["produto total", ...W.map(r => r.tp)], ["produto marginal", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["produto médio", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i> (caixas)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["receita total", PR.tr, BE.tr, LO.tr], ["custos explícitos", PR.explicit, BE.explicit, LO.explicit], ["custos implícitos", M.IMP, M.IMP, M.IMP],
  ["lucro contábil", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["lucro econômico", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Produção, custos e o modelo de concorrência perfeita", sub: "custos e a firma competitiva",
    body: `
      <p class="lede">Uma firma transforma insumos em produto, paga por eles e escolhe quanto produzir. Em um mercado perfeitamente competitivo, ela não escolhe seu preço: o mercado o define.</p>
      <p>A figura mostra um mercado hipotético de morangos à esquerda e uma de suas ${farms(n0)} fazendas idênticas à direita. A oferta e a demanda do mercado definem o preço, ${usd(BE.P)} a caixa; a linha azul tracejada o leva até a fazenda, que pode vender quantas caixas quiser a esse preço e nenhuma a um preço maior. A fazenda produz ${BE.q} caixas por dia, onde o preço encontra seu custo marginal (vermelho).</p>
      <p>Então a demanda sobe. O preço salta para ${usd(PR.P)}, a fazenda produz mais e tem lucro econômico (o retângulo vermelho). O lucro atrai novas fazendas, a oferta se desloca para a direita e o preço volta para ${usd(BE.P)}, o ponto mais baixo do custo total médio da fazenda. Quando a demanda cai, os prejuízos expulsam fazendas até o preço voltar de novo.</p>
      <p>Este capítulo constrói esse quadro desde o início: o que mais um trabalhador acrescenta à produção (3.1), quanto a produção custa no curto prazo (3.2) e no longo prazo (3.3), o que os economistas entendem por lucro (3.4), como uma firma escolhe sua produção (3.5), quando ela encerra a produção ou sai (3.6) e por que um mercado perfeitamente competitivo acaba eficiente (3.7). Todo custo nestas páginas vem da tabela de custos de uma só fazenda, então os números concordam de página em página. Esta é a Unidade 3 de AP Microeconomics, 22–25% da seção de múltipla escolha, a maior unidade da prova.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "O mercado define o preço; a fazenda o aceita",
  },
  {
    kicker: '3.1', title: "A função de produção", sub: "entram insumos, sai produto",
    body: `
      <p class="lede">Uma <b>função de produção</b> diz quanto produto uma firma obtém de cada combinação de insumos.</p>
      <p>Os economistas dividem o tempo conforme o que uma firma pode mudar:</p>
      <ul>
        <li>No <b>curto prazo</b>, pelo menos um insumo é <b>fixo</b>, em geral o capital: o prédio, as máquinas. A firma muda a produção mudando seus insumos <b>variáveis</b>, como o trabalho.</li>
        <li>No <b>longo prazo</b>, todo insumo é variável: a firma pode construir uma planta maior ou fechar uma. Não há insumo fixo.</li>
      </ul>
      <p>O curto prazo não é um número de meses. Um food truck pode dobrar sua cozinha em uma semana; uma siderúrgica precisa de anos.</p>
      <p>Uma padaria hipotética tem uma cozinha e seus fornos (fixos) e contrata padeiros (variável). O <b>produto total</b> (TP) é sua produção para cada número de trabalhadores:</p>
      ${workTable}
      <p>A figura percorre o TP, contratando um trabalhador por vez (o degrau vermelho é o que esse trabalhador acrescenta). A produção sobe rápido no início, depois mais devagar, atinge o pico de ${M.TPMAX.tp} pães com ${M.TPMAX.L} trabalhadores e cai quando o ${M.TPMAX.L + 1}º trabalhador lota a cozinha.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "Produto total à medida que se contrata",
  },
  {
    kicker: '3.1', title: "Produto marginal e médio", sub: "retornos marginais decrescentes",
    body: `
      <p class="lede">O <b>produto marginal</b> (MP) é a produção extra de mais uma unidade de um insumo: MP = ΔTP ÷ ΔL. O <b>produto médio</b> (AP) é a produção por unidade de insumo: AP = TP ÷ L.</p>
      <p>O 1º trabalhador da padaria acrescenta ${W[1].mp} pães, o 2º ${W[2].mp}, o 3º ${W[3].mp}: o MP sobe enquanto os trabalhadores <b>se especializam</b>, um misturando, um modelando, um nos fornos. O ${M.DMR}º acrescenta só ${W[M.DMR].mp}, depois ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp} e ${f(W[M.DMR + 3].mp, 0)}.</p>
      <p>Essa queda são os <b>retornos marginais decrescentes</b>: à medida que uma firma acrescenta mais de um insumo mantendo os outros fixos, cada unidade extra acaba acrescentando menos produção que a anterior. Os trabalhadores dividem a mesma cozinha e os mesmos fornos. É uma ideia de curto prazo; no longo prazo a padaria poderia construir uma segunda cozinha.</p>
      <p>No gráfico de baixo, o MP (vermelho) é traçado na metade entre os números de trabalhadores, já que o MP de cada trabalhador é a variação entre eles. Três coisas para ler nele:</p>
      <ul>
        <li>Enquanto o MP é positivo, o TP sobe; o TP é máximo onde o MP chega a zero; um MP negativo (o ${M.PF.n}º trabalhador, ${f(W[M.PF.n].mp, 0)}) faz o TP cair.</li>
        <li>Quando o MP está acima do AP, puxa a média para cima; abaixo, para baixo. Assim, <b>o MP cruza o AP no máximo do AP</b>: ${g(M.APMAX.ap)} pães por trabalhador com ${M.APMAX.L} trabalhadores.</li>
        <li>Os retornos marginais decrescentes começam onde o MP atinge o pico, não onde se torna negativo.</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "O MP sobe, depois diminui, e cruza o AP no pico dele",
  },
  {
    kicker: '3.2', title: "Custo fixo, variável e total", sub: "quanto a produção custa no curto prazo",
    body: `
      <p class="lede">No curto prazo, o <b>custo total</b> de uma firma é seu <b>custo fixo</b> mais seu <b>custo variável</b>: TC = TFC + TVC.</p>
      <ul>
        <li>Os <b>custos fixos</b> não mudam com a produção: aluguel da terra, seguro, o financiamento do galpão de embalagem. São os mesmos em toda produção, <i>inclusive zero</i>: uma fazenda que não colhe nada ainda os paga.</li>
        <li>Os <b>custos variáveis</b> aumentam com a produção: salários dos colhedores, caixas, combustível. Produção zero, custo variável zero.</li>
      </ul>
      <p>A partir daqui, uma fazenda hipotética de morangos. Seus custos diários:</p>
      ${totTable}
      <p>O TFC é uma linha horizontal em ${usd(M.C.fc)}. O TVC parte de zero e sobe, devagar no início e depois mais rápido. O TC é o TVC elevado em ${usd(M.C.fc)}: as duas curvas têm o mesmo formato e a mesma inclinação em toda produção, e a distância entre elas é sempre o TFC. A barra da figura empilha as duas partes na produção que a fazenda está gerando.</p>
      <p>No longo prazo não há custos fixos: todo custo é variável (3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "O TC é o TVC elevado pelo TFC",
  },
  {
    kicker: '3.2', title: "Custo médio e marginal", sub: "O MC cruza o AVC e o ATC em seus pontos mais baixos",
    body: `
      <p class="lede">O <b>custo marginal</b> é o custo extra de mais uma unidade: MC = ΔTC ÷ ΔQ. Os <b>custos médios</b> são custos por unidade: AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
      ${avgTable}
      <p>Como o TFC nunca muda, o MC também é ΔTVC ÷ ΔQ: indo de ${C[7].q} a ${C[8].q} caixas, o TC sobe de ${C[7].tc} para ${C[8].tc} e o TVC de ${C[7].vc} para ${C[8].vc}, ambos em ${C[8].mc}.</p>
      <ul>
        <li>O <b>AFC</b> cai em toda produção: os mesmos ${usd(M.C.fc)} distribuídos por mais caixas.</li>
        <li>O <b>MC</b> cai e depois sobe: seu ponto mais baixo está em ${M.MCMIN.q} caixas (${usd(M.MCMIN.c)} na curva). Os pontos vermelhos são o MC da tabela, traçado na metade entre as produções.</li>
        <li>O <b>AVC</b> e o <b>ATC</b> têm forma de U. A distância entre eles é o AFC, então ela diminui à medida que a produção cresce.</li>
      </ul>
      <p>O marginal puxa o médio. Enquanto o MC está abaixo de uma média, ele a puxa para baixo; quando está acima, a puxa para cima. Assim, <b>o MC cruza o AVC e o ATC em seus mínimos</b>: o do AVC em ${M.SHUT.q} caixas, ${usd(M.SHUT.c)}; o do ATC em ${M.BE.q} caixas, ${usd(M.BE.c)}. Desenhe assim na prova: o MC subindo pelo fundo de cada U, o fundo do AVC à esquerda e abaixo do fundo do ATC.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "O MC passa pelos fundos do AVC e do ATC",
  },
  {
    kicker: '3.2', title: "Por que o custo marginal sobe", sub: "e o que desloca as curvas de custo",
    body: `
      <p class="lede">O custo marginal é a imagem espelhada do produto marginal. Os retornos marginais decrescentes dão à curva de MC inclinação positiva.</p>
      <p>De volta à padaria, cada trabalhador custa ${usd(M.PF.wage)} por dia. O custo extra de um pão é o salário dividido pelos pães que esse trabalhador acrescenta, MC = <i>w</i> ÷ MP:</p>
      <ul>
        <li>contratar o 3º trabalhador (MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = ${usd(mcw(3))} por pão;</li>
        <li>o 5º (MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))};</li>
        <li>o 6º (MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
      </ul>
      <p>Quando o MP sobe, o MC cai: essa é a parte decrescente do MC, vinda da <b>especialização e da divisão do trabalho</b>, cada trabalhador fazendo bem uma tarefa. Quando o MP diminui, o MC sobe.</p>
      <p>As curvas de custo se deslocam quando muda o custo de um insumo ou sua produtividade. A figura roda três casos contra as curvas da fazenda (cinza):</p>
      <ul>
        <li><b>Um insumo variável custa mais</b> (salários sobem ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%): MC, AVC e ATC se deslocam para cima. O AFC não se move.</li>
        <li><b>Um custo fixo sobe</b> (aluguel sobe ${usd(M.SHIFTS.cases[1].df)} por dia): só o AFC e o ATC se deslocam para cima. MC e AVC não se movem, pois contam apenas o custo variável.</li>
        <li><b>A produtividade sobe</b> (melhor tecnologia, trabalhadores mais qualificados): cada caixa exige menos insumo, então MC, AVC e ATC se deslocam para baixo.</li>
      </ul>
      <p>O segundo caso é um favorito da AP: um imposto de valor fixo ou uma taxa de licença é um custo fixo, então deixa o MC, e portanto a produção que maximiza o lucro (3.5), inalterado.</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "Salários, aluguel, tecnologia",
  },
  {
    kicker: '3.3', title: "Custos de longo prazo", sub: "economias de escala e escala mínima eficiente",
    body: `
      <p class="lede">No longo prazo, uma firma pode mudar todos os insumos, então todos os custos são variáveis. Ela escolhe o tamanho de sua planta.</p>
      <p>Cada tamanho de planta tem sua própria curva de ATC de curto prazo (cinza). A curva de <b>custo total médio de longo prazo</b> (LRATC, vermelho) é o menor custo por unidade em cada produção quando a firma pode escolher qualquer tamanho: ela corre por baixo de todas, tocando cada uma.</p>
      <p>Seu formato vem dos <b>retornos de escala</b>, o que acontece com a produção quando todos os insumos crescem na mesma proporção:</p>
      <ul>
        <li><b>Retornos crescentes de escala</b>: dobre todos os insumos e a produção mais que dobra. O custo por unidade cai: <b>economias de escala</b>. Firmas maiores podem especializar trabalhadores e gerentes, usar máquinas maiores e mais eficientes e comprar insumos em volume.</li>
        <li><b>Retornos constantes de escala</b>: a produção dobra; a LRATC é plana.</li>
        <li><b>Retornos decrescentes de escala</b>: a produção menos que dobra. O custo por unidade sobe: <b>deseconomias de escala</b>. Uma firma muito grande é difícil de coordenar; os gerentes perdem a noção do que acontece abaixo deles.</li>
      </ul>
      <p>A menor produção em que a LRATC atinge seu ponto mais baixo é a <b>escala mínima eficiente</b> (MES): aqui ${M.LR.mes} caixas por dia, a ${usd(M.LR.min)} a caixa. A planta da própria fazenda (azul, a partir de sua tabela de custos) toca a LRATC exatamente ali.</p>
      <p>A MES ajuda a definir quantas firmas um mercado comporta. Os compradores querem ${M.E0.Q.toFixed(0)} mil caixas por dia a ${usd(M.LR.min)}, o suficiente para ${farms(n0)} fazendas na escala mínima eficiente: muitas firmas pequenas, como a concorrência perfeita exige. Onde a MES é grande em comparação com a demanda do mercado inteiro, como na fabricação de aviões, só poucas firmas conseguem produzir a baixo custo, e o mercado é concentrado (Capítulo 4).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "A LRATC sob todo tamanho de planta",
  },
  {
    kicker: '3.4', title: "Tipos de lucro", sub: "contábil, econômico e normal",
    body: `
      <p class="lede">Lucro é receita menos custo, mas quais custos? Os contadores subtraem os <b>custos explícitos</b>, o dinheiro pago. Os economistas também subtraem os <b>custos implícitos</b>: o custo de oportunidade dos recursos que o dono já possui.</p>
      <ul>
        <li><b>Lucro contábil</b> = receita total − custos explícitos.</li>
        <li><b>Lucro econômico</b> = receita total − custos explícitos − custos implícitos = lucro contábil − custos implícitos.</li>
      </ul>
      <p>A dona da fazenda trabalha nela mesma, abrindo mão de um emprego de ${usd(M.IMPLICIT.wage)} por dia em outro lugar, e mantém nela economias que renderiam ${usd(M.IMPLICIT.interest)} por dia em juros. Seus custos implícitos, ${usd(M.IMP)} por dia, fazem parte do custo fixo da fazenda. A três preços:</p>
      ${profTable}
      <p>A ${usd(BE.P)}, o lucro contábil da fazenda, ${usd(BE.acct)}, paga exatamente seus custos implícitos: o lucro econômico é zero. Esse é o <b>lucro normal</b>, o retorno que apenas mantém a dona neste negócio em vez de na sua segunda melhor opção. Uma firma com lucro econômico zero está indo tão bem quanto poderia em qualquer outro lugar.</p>
      <p>As firmas respondem ao lucro <b>econômico</b>, não ao contábil. A ${usd(LO.P)}, a fazenda mostra um prejuízo contábil de ${usd(-LO.acct)}, mas seu prejuízo econômico, ${usd(-LO.profit)}, é o que diz à dona que se daria melhor em outro lugar. Um negócio pode mostrar lucro contábil e ainda assim perder dinheiro no sentido econômico; seus donos o abandonarão no longo prazo (3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "Receita, custos e dois tipos de lucro",
  },
  {
    kicker: '3.5', title: "Maximização do lucro", sub: "produza onde MR = MC",
    body: `
      <p class="lede">Uma firma obtém o maior lucro na produção em que a <b>receita marginal é igual ao custo marginal</b>: MR = MC.</p>
      <p>A <b>receita marginal</b> é a receita extra de mais uma unidade, ΔTR ÷ ΔQ. Uma fazenda em um mercado competitivo vende cada caixa ao preço de mercado, então seu MR é o preço, aqui ${usd(M.MAXP)}.</p>
      <p>Pense em uma caixa de cada vez. Se a próxima caixa acrescenta mais à receita do que ao custo (MR &gt; MC), produzi-la eleva o lucro: produza-a. Se acrescenta mais ao custo (MR &lt; MC), reduz o lucro: não a produza. Então expanda até MR = MC.</p>
      ${maxTable}
      <p>A ${C[9].q}ª caixa custa ${usd(C[9].mc)} e traz ${usd(M.MAXP)}: produza-a. A ${C[10].q}ª custa ${usd(C[10].mc)}: o lucro cai de ${usd(maxRows[4][3])} para ${usd(maxRows[5][3])}. Com uma tabela, produza a última unidade para a qual MR ≥ MC.</p>
      <p>O gráfico da esquerda mostra a mesma resposta em totais: o lucro é a diferença entre TR e TC (vermelho), máximo em ${PR.q} caixas, onde as duas curvas são paralelas: a inclinação da TR é o MR, a inclinação do TC é o MC.</p>
      <p>MR = MC encontra a <i>melhor</i> produção; não promete lucro. A melhor pode ser um prejuízo, se o preço for baixo (3.6). E MR = MC vale onde o MC está subindo: onde o MC está caindo ao cruzar o MR, mais uma unidade ainda acrescenta lucro.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "A maior diferença está onde MR = MC",
  },
  {
    kicker: '3.6', title: "Produzir ou encerrar", sub: "a decisão de curto prazo",
    body: `
      <p class="lede">No curto prazo, uma firma continua produzindo enquanto o preço cobrir seu custo variável médio. Se o preço cair abaixo do AVC mínimo, ela encerra a produção.</p>
      <p>Uma firma que <b>encerra a produção</b> não produz nada, mas ainda paga seus custos fixos: seu prejuízo é o TFC. Então a questão é se produzir perde menos do que isso. Perde sempre que a receita cobre o custo variável (TR ≥ TVC, ou P ≥ AVC): cada dólar acima do AVC vai para o custo fixo.</p>
      <ul>
        <li><b>P &gt; ATC</b> (${usd(PR.P)}): lucro econômico. Produza ${PR.q} caixas.</li>
        <li><b>P = ATC mín.</b> (${usd(BE.P)}): o <b>ponto de equilíbrio</b>, ${BE.q} caixas. Lucro normal, lucro econômico zero.</li>
        <li><b>AVC mín. ≤ P &lt; ATC</b> (${usd(LO.P)}): um prejuízo, mas continue produzindo. Com ${LO.q} caixas a receita é ${usd(LO.tr)} contra um custo variável de ${usd(C[LO.q].vc)}, sobrando ${usd(LO.tr - C[LO.q].vc)} para o custo fixo de ${usd(M.C.fc)}. O prejuízo, ${usd(-LO.profit)}, é melhor que o ${usd(M.C.fc)} de encerrar.</li>
        <li><b>P &lt; AVC mín.</b> (${usd(SH.P)}): <b>encerre a produção</b>. Nenhuma produção cobre o custo variável; cada caixa aprofunda o prejuízo. Perca os ${usd(M.C.fc)} e nada mais.</li>
      </ul>
      <p>O <b>ponto de encerramento</b> é o mínimo do AVC, (${M.SHUT.q} caixas, ${usd(M.SHUT.c)}). Assim, a <b>curva de oferta de curto prazo</b> da firma é sua curva de MC acima do AVC mínimo: a cada preço ela oferta onde P = MC, e nada abaixo de ${usd(M.SHUT.c)}. Somar o MC de todas as fazendas dá a curva de oferta do mercado.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "Lucro, equilíbrio, prejuízo, encerramento",
  },
  {
    kicker: '3.6', title: "Entrar ou sair", sub: "a decisão de longo prazo",
    body: `
      <p class="lede">No longo prazo, sem barreiras à entrada ou à saída, as firmas entram em um mercado onde há lucro econômico e saem de um onde esperam prejuízos econômicos.</p>
      <p>Acompanhe o ciclo da figura, com todas as fazendas iguais à nossa:</p>
      <ol>
        <li>O mercado começa em equilíbrio de longo prazo: ${farms(n0)} fazendas, preço ${usd(M.E0.P)}, ${M.E0.Q.toFixed(0)} mil caixas por dia. Cada fazenda empata.</li>
        <li>A demanda sobe ${M.MK.s} mil caixas a cada preço. No curto prazo, o número de fazendas é fixo, então o preço sobe para ${usd(M.ESR.P)} e cada fazenda produz ${PR.q} caixas, com um lucro econômico de ${usd(PR.profit)} por dia.</li>
        <li>Esse lucro é um sinal: os recursos rendem mais aqui do que em outro lugar. Novas fazendas <b>entram</b>, a oferta de mercado se desloca para a direita e o preço cai, até voltar a ${usd(M.ELR.P)}, o mínimo do ATC, e o lucro acabar. Agora ${farms(n1)} fazendas produzem ${M.ELR.Q.toFixed(0)} mil caixas.</li>
        <li>A demanda volta a cair. Com o setor maior, o preço cai para ${usd(M.ELO.P)}: cada fazenda perde ${usd(-LO.profit)} por dia, mas cobre o AVC, então continua produzindo por enquanto.</li>
        <li>No longo prazo, os prejuízos levam as fazendas a <b>sair</b>. A oferta se desloca para a esquerda até o preço ser ${usd(M.E0.P)} de novo.</li>
      </ol>
      <p>A entrada e a saída movem a <b>curva de oferta do mercado</b>; cada firma apenas desliza ao longo do seu próprio MC. Elas só param quando o lucro econômico é zero, então uma firma competitiva tem apenas lucro normal no longo prazo.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "O lucro atrai entradas; os prejuízos expulsam firmas",
  },
  {
    kicker: '3.7', title: "Concorrência perfeita", sub: "tomadoras de preço: P = MR = AR = D",
    body: `
      <p class="lede">Um mercado <b>perfeitamente competitivo</b> tem muitas firmas pequenas vendendo um produto idêntico, sem barreiras à entrada ou à saída. Nenhuma firma sozinha tem poder de mercado.</p>
      <ul>
        <li><b>Muitos vendedores</b>, cada um pequeno demais para mudar o preço de mercado; e muitos compradores.</li>
        <li>Um <b>produto idêntico (padronizado)</b>: os morangos de uma fazenda são tão bons quanto os de outra.</li>
        <li><b>Livre entrada e saída</b>, e compradores e vendedores que conhecem o preço.</li>
      </ul>
      <p>Assim, cada firma é <b>tomadora de preço</b>. Pode vender tudo o que quiser ao preço de mercado, e nada acima dele: os compradores iriam à fazenda ao lado. Sua curva de demanda é <b>perfeitamente elástica</b>, uma linha horizontal no preço de mercado.</p>
      <p>Toda caixa é vendida pelo mesmo preço, então cada uma acrescenta esse preço à receita (MR = P) e a receita por caixa também é esse preço (AR = TR ÷ Q = P). Para uma firma competitiva, <b>P = MR = AR = D</b>: uma só linha.</p>
      <p>A prova AP pede isso como <b>gráficos lado a lado</b>, como na figura. O mercado (esquerda) tem uma demanda decrescente e uma oferta crescente; o cruzamento define o preço. Leve esse preço até a firma (direita) como a linha horizontal MR = D e depois marque a produção onde ela encontra o MC. Rotule a quantidade do mercado <i>Q</i><sub>M</sub> e a da firma <i>Q</i><sub>F</sub>: as ${BE.q} caixas da fazenda são uma parcela minúscula das ${M.E0.Q.toFixed(0)} mil do mercado.</p>
      <p>Os preços transmitem informação: o preço de mercado diz a cada fazenda quanto os compradores valorizam mais uma caixa, e a fazenda produz até seu custo marginal chegar a esse valor. Nenhuma fazenda precisa saber mais nada.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "Lado a lado: mercado e firma",
  },
  {
    kicker: '3.7', title: "Lucro e prejuízo no gráfico", sub: "um retângulo: (P − ATC) × Q",
    body: `
      <p class="lede">No gráfico da firma, o lucro ou prejuízo econômico é um retângulo: sua altura é a diferença entre o preço e o ATC na produção escolhida, sua largura é a produção.</p>
      <p>Lucro = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. Para sombreá-lo: ache Q onde MR = MC; suba até o ATC nesse Q; o retângulo vai entre a linha de preço e esse ATC, de zero até Q.</p>
      <ul>
        <li>A ${usd(PR.P)}: ${PR.q} caixas, ATC ${usd(PR.atc)}. Lucro (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}, o mesmo que TR − TC = ${PR.tr} − ${PR.tc}. O retângulo fica acima do ATC e abaixo do preço.</li>
        <li>A ${usd(BE.P)}: ${BE.q} caixas, ATC ${usd(BE.atc)}. Sem retângulo: lucro econômico zero.</li>
        <li>A ${usd(LO.P)}: ${LO.q} caixas, ATC ${usd(LO.atc)}. Prejuízo (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. O retângulo fica abaixo do ATC e acima do preço.</li>
      </ul>
      <p>Os deslizes comuns: usar a produção onde P = ATC ou onde o ATC é mais baixo (a firma produz onde MR = MC); medir a altura até o AVC em vez do ATC; ou ler o ATC na produção errada.</p>
      <p>Com prejuízo, a fazenda ainda produz quando P ≥ AVC. A ${usd(LO.P)}, o AVC com ${LO.q} caixas é ${usd(LO.avc)}, abaixo do preço, então produzir perde ${usd(-LO.profit)} onde encerrar perderia ${usd(M.C.fc)}.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "O retângulo de lucro ou prejuízo",
  },
  {
    kicker: '3.7', title: "Equilíbrio de longo prazo e eficiência", sub: "P = MC = ATC mín.",
    body: `
      <p class="lede">No equilíbrio de longo prazo, um mercado perfeitamente competitivo é <b>eficiente na alocação</b> e <b>eficiente na produção</b>, e toda firma tem lucro econômico zero.</p>
      <ul>
        <li><b>Eficiência alocativa</b>: o mercado produz a quantidade que a sociedade mais valoriza, onde o benefício marginal da última unidade é igual ao seu custo marginal. A demanda mede o benefício marginal dos compradores; a oferta, o custo marginal das firmas. No equilíbrio, o preço é igual a ambos: <b>P = MB = MC</b>, aqui ${usd(M.E0.P)} em ${M.E0.Q.toFixed(0)} mil caixas. Longe dele, a barra vermelha é a diferença: além do equilíbrio, uma caixa custa mais do que vale para os compradores; aquém dele, uma caixa que vale mais que o custo deixa de ser produzida.</li>
        <li><b>Eficiência produtiva</b>: bens produzidos ao menor custo possível, no mínimo do ATC. No longo prazo, a entrada e a saída forçam o preço ao ATC mínimo, e cada firma produz ali: <b>P = ATC mín.</b>, ${BE.q} caixas a ${usd(BE.atc)}. Em qualquer outra produção (a barra vermelha na fazenda), cada caixa custaria mais.</li>
        <li><b>Lucro econômico zero</b>: P = ATC. Apenas lucro normal.</li>
      </ul>
      <p>Os três valem juntos em um só ponto: <b>P = MR = MC = ATC mín.</b> A eficiência alocativa vale também no equilíbrio de curto prazo, já que toda firma já produz onde P = MC; a eficiência produtiva espera o longo prazo, quando a entrada e a saída levam o preço ao ATC mínimo.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = ATC mín.",
  },
  {
    kicker: '3.7', title: "Custo constante, crescente e decrescente", sub: "a curva de oferta de longo prazo",
    body: `
      <p class="lede">Onde o preço se fixa depois da entrada depende de o crescimento do setor mudar ou não os custos de suas firmas. A <b>curva de oferta de longo prazo</b> (LRS) une os equilíbrios de longo prazo.</p>
      <p>Na figura, a demanda sobe de D<sub>0</sub> para D<sub>1</sub>. O preço primeiro salta ao longo da oferta de curto prazo até ${usd(M.ESR.P)}; depois as firmas entram. Onde termina depende do setor:</p>
      <ul>
        <li><b>Setor de custo constante</b>: a entrada não muda os preços dos insumos, então o ATC de cada firma fica onde está e o preço volta a ${usd(M.LRS.P[0])}. A LRS é <b>horizontal</b>; a produção sobe para ${M.LRS_Q[0].toFixed(0)} mil caixas.</li>
        <li><b>Setor de custo crescente</b>: as novas firmas elevam o preço de insumos escassos (terras agrícolas, colhedores), deslocando para cima as curvas de custo de toda firma. O novo preço de longo prazo é mais alto, ${usd(M.LRS.P[1])}. A LRS <b>tem inclinação positiva</b>; produção de ${M.LRS_Q[1].toFixed(0)} mil.</li>
        <li><b>Setor de custo decrescente</b>: um setor maior reduz os custos de suas firmas, por exemplo quando os fornecedores de insumos especializados crescem e ficam mais baratos. O novo preço é mais baixo, ${usd(M.LRS.P[2])}. A LRS <b>tem inclinação negativa</b>; produção de ${M.LRS_Q[2].toFixed(0)} mil.</li>
      </ul>
      <p>Em cada caso, as firmas terminam no mínimo de seu (novo) ATC com lucro econômico zero: o preço de longo prazo é definido por onde, em seus custos de longo prazo, o setor opera. A maior parte deste capítulo supôs custo constante; muitos setores que usam um insumo escasso são de custo crescente.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "Horizontal, crescente, decrescente",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `As curvas de custo da fazenda, a partir de sua tabela de custos. O MC (vermelho) cruza o AVC em seu mínimo (${M.SHUT.q} caixas, ${usd(M.SHUT.c)}) e o ATC em seu mínimo (${M.BE.q} caixas, ${usd(M.BE.c)}).`, facts: () => [["AVC mín.", usd(M.SHUT.c)], ["ATC mín.", usd(M.BE.c)], ["custo fixo", usd(M.C.fc)]] },
  [`${K}price`]: { text: "O preço que a fazenda toma do mercado: sua demanda, receita marginal e receita média, uma só linha horizontal. Ela produz onde a linha encontra o MC.", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "Lucro ou prejuízo econômico: (P − ATC) × Q na produção em que P = MC. Acima do ATC é lucro; abaixo, prejuízo.", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= lucro", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `Demanda de mercado por morangos: Qd = ${M.MK.A} − P, em milhares de caixas por dia, deslocada quando mudam gostos, rendas ou outros determinantes.`, facts: s => [["deslocada em", `${f(side(s).s, 0)} mil caixas`]] },
  msup: { text: "Oferta de mercado de curto prazo: o MC de cada fazenda acima do AVC mínimo, vezes o número de fazendas. A entrada a desloca para a direita; a saída, para a esquerda.", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["cada uma produz", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "O equilíbrio de mercado: o preço que toda fazenda toma.", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} mil caixas`], ['now', a.phase]]; } },
  edem: { text: "Demanda de mercado: o que os compradores pagarão por mais uma caixa, seu benefício marginal.", facts: () => [["no equilíbrio", usd(M.E0.P)]] },
  esup: { text: `Oferta de mercado: os custos marginais das ${farms(n0)} fazendas somados.`, facts: () => [["no equilíbrio", usd(M.E0.P)]] },
  eeq: { text: "Equilíbrio de longo prazo: P = MB = MC, a quantidade eficiente na alocação.", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} mil caixas`]] },
  elost: { text: "Uma sonda fora do equilíbrio. No mercado, a diferença entre o benefício marginal e o custo marginal; na fazenda, quanto o ATC está acima de seu mínimo.", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["Q do mercado", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["Q da fazenda", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "Produto total: a produção da padaria para cada número de trabalhadores, com a cozinha fixa.", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "Produto marginal: os pães extras de mais um trabalhador. Sobe, depois diminui e se torna negativo.", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "Produto médio: pães por trabalhador. O MP o cruza no pico.", facts: () => [["AP máximo", `${g(M.APMAX.ap)} com ${M.APMAX.L} trabalhadores`]] },
  workers: { text: "O insumo variável: padeiros, contratados um por vez para uma cozinha de tamanho fixo.", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `${usd(M.PF.wage)} por dia`]] },
  totals: { text: `Custo fixo, variável e total. O TC e o TVC têm o mesmo formato, separados por ${usd(M.C.fc)}.`, facts: () => [['TFC', usd(M.C.fc)], ["TVC em 8", usd(C[8].vc)], ["TC em 8", usd(C[8].tc)]] },
  stack: { text: "Custo total na produção atual: custo variável (azul) sob o custo fixo (cinza).", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "Custo marginal: a inclinação do TC (e do TVC). Pontos vermelhos: o MC da tabela, na metade entre as produções.", facts: () => [["MC mais baixo", `${usd(M.MCMIN.c)} com ${M.MCMIN.q} caixas`], ["cruza o AVC", `${M.SHUT.q} crates`], ["cruza o ATC", `${M.BE.q} crates`]] },
  avgs: { text: "ATC (tinta), AVC (azul) e AFC (cinza). A diferença entre ATC e AVC é o AFC.", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "O MC cruza o AVC e o ATC em seus pontos mais baixos.", facts: () => [["AVC mín.", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["ATC mín.", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "Todo custo por unidade na produção atual.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "As curvas de custo da fazenda antes de qualquer mudança.", facts: () => [["AVC mín.", usd(M.SHUT.c)], ["ATC mín.", usd(M.BE.c)]] },
  shifted: { text: "As curvas de custo depois da mudança. O preço de um insumo variável move MC, AVC e ATC; um custo fixo move só AFC e ATC.", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["MC com 8 caixas", usd(M.mc(8, a.k))], ["ATC com 8 caixas", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "Custo total médio de longo prazo: o menor custo por caixa em cada produção quando todos os insumos podem mudar.", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} caixas (MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "As curvas de ATC de curto prazo de outros tamanhos de planta. A LRATC toca cada uma por baixo.", facts: () => [["plantas desenhadas", M.LR.plants.join(', ')]] },
  farmplant: { text: "O ATC de curto prazo desta fazenda, a partir de sua tabela de custos: seu fundo toca a LRATC na escala mínima eficiente.", facts: () => [["ATC mín.", `${usd(M.BE.c)} com ${M.BE.q} caixas`]] },
  mes: { text: "Escala mínima eficiente: a menor produção com o menor custo médio de longo prazo.", facts: () => [['MES', `${M.LR.mes} caixas por dia`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "Uma firma se movendo ao longo da LRATC: economias de escala, depois retornos constantes, depois deseconomias.", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "Receita total: preço × quantidade.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "Custos econômicos: custos explícitos pagos, mais custos implícitos (o salário e os juros a que a dona renuncia).", facts: () => [['implicit', usd(M.IMP)], ["explícito a $87", usd(PR.explicit)]] },
  acct: { text: "Lucro contábil: receita menos apenas os custos explícitos.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "Lucro econômico: receita menos custos explícitos e implícitos. Zero é lucro normal.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `Receita total (uma reta, inclinação ${usd(M.MAXP)}) e custo total.`, facts: () => [["TR com 9", usd(PR.tr)], ["TC com 9", usd(PR.tc)]] },
  gap: { text: "Lucro: a distância vertical entre TR e TC, maior onde suas inclinações, MR e MC, são iguais.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "Receita marginal (o preço) e custo marginal. Produza onde se encontram, sobre o MC crescente.", facts: () => [['MR', usd(M.MAXP)], ["MC = MR em", `${PR.q} crates`]] },
  mprobe: { text: "Mais uma caixa: vale produzir enquanto MR ≥ MC.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "O ponto de equilíbrio (ATC mín.) e o ponto de encerramento (AVC mín.).", facts: () => [['break-even', `${usd(M.BE.c)}, ${M.BE.q} caixas`], ['shutdown', `${usd(M.SHUT.c)}, ${M.SHUT.q} caixas`]] },
  ldem: { text: "Demanda de mercado antes e depois de subir.", facts: () => [['shift', `${M.MK.s} mil caixas`]] },
  lsup: { text: "Oferta de curto prazo com as fazendas originais. A demanda subindo ao longo dela leva o preço para cima primeiro.", facts: () => [["preço de curto prazo", usd(M.ESR.P)]] },
  lrs: { text: "Oferta de longo prazo: pelos equilíbrios de longo prazo antes e depois da entrada.", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["preço de longo prazo", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};

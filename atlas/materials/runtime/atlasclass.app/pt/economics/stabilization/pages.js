// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `US$${n0(v)} bilhões`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Consequências de longo prazo das políticas de estabilização", sub: "o que a política faz agora e o que ela deixa para depois",
    body: `
      <p class="lede">A política fiscal e a política monetária podem tirar uma economia da recessão ou esfriar um período de expansão excessiva. Este capítulo acompanha cada política além do curto prazo, até o que ela faz com a inflação, com a dívida pública e com o crescimento de longo prazo.</p>
      <p>A figura mostra uma política como uma cadeia de gráficos ligados: o mercado monetário e o investimento em cima, a demanda e a oferta agregadas embaixo. Uma economia hipotética está em recessão: o PIB real é ${d(R.y)}, abaixo do seu produto de pleno emprego de ${d(EC.yf)}. O banco central compra títulos, então a oferta de moeda sobe (vermelho) e a taxa de juros cai (azul). O crédito mais barato aumenta o investimento, e a demanda agregada se desloca para a direita até o hiato se fechar.</p>
      <p>Toda questão de prova desta unidade é uma cadeia como essa: uma causa, uma curva que se desloca e seu efeito no gráfico seguinte. Desenhe cada gráfico, identifique os eixos e as curvas, e mostre o sentido de cada mudança.</p>
      <p>Depois, o longo prazo. A <b>curva de Phillips</b> troca inflação por desemprego apenas até que as expectativas se ajustem. O crescimento da moeda, no longo prazo, só eleva os preços. Os déficits aumentam a <b>dívida pública</b> e podem <b>expulsar</b> (crowding out) o investimento privado que constrói capital e, com ele, o crescimento futuro. As últimas páginas perguntam o que faz uma economia crescer e o que a política pode fazer a respeito.</p>`,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "Uma política, três gráficos",
  },
  {
    kicker: '5.1', title: "Ações de política no curto prazo", sub: "do instrumento de política ao produto e ao nível de preços",
    body: `
      <p class="lede">No curto prazo, tanto a política fiscal quanto a monetária funcionam deslocando a <b>demanda agregada</b>.</p>
      <p><b>Política monetária expansionista</b>, passo a passo, na figura:</p>
      <ol>
        <li>O banco central compra títulos do governo (uma <b>compra no mercado aberto</b>). As reservas bancárias sobem e a oferta de moeda cresce de ${d(CH.m0)} para ${d(CH.m1)}: <i>MS</i> se desloca para a direita.</li>
        <li>No mercado monetário, a taxa de juros nominal cai de ${pc(CH.i0)} para ${pc(M.I1)}.</li>
        <li>O investimento, que é sensível à taxa de juros, sobe de ${d(CH.inv0)} para ${d(M.INV1)}.</li>
        <li>Com uma propensão marginal a consumir de ${CH.mpc}, o multiplicador de gastos é 1/(1 − ${CH.mpc}) = ${M.MULT}, então a AD se desloca para a direita em ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}.</li>
        <li>O PIB real sobe de ${d(R.y)} para ${d(EC.yf)}, o desemprego cai e o nível de preços sobe de ${R.p} para ${EC.p0}.</li>
      </ol>
      <p>O produto sobe menos do que o deslocamento da AD (${n0(EC.yf - R.y)}, e não ${n0(M.AD_SHIFT)}) porque a SRAS é inclinada para cima: parte do gasto extra vai para preços mais altos.</p>
      <p>Os outros instrumentos geram a mesma cadeia: uma <b>taxa de redesconto</b> menor ou uma <b>taxa de juros sobre reservas</b> menor. O Federal Reserve paga juros sobre reservas desde 2008 e, desde 2019, adota um regime de <b>reservas amplas</b>: ele conduz as taxas de curto prazo principalmente pelas taxas que ele mesmo define, sobretudo a taxa de juros sobre os saldos de reservas, e não pela alteração da quantidade de reservas. O <b>compulsório</b> é de 0% desde 26 de março de 2020. A política <b>contracionista</b> (venda de títulos, aumento dessas taxas) percorre todas as setas no sentido contrário.</p>
      <p>A <b>política fiscal</b> desloca a AD diretamente: mais gastos do governo (<i>G</i>), impostos menores ou mais transferências a aumentam; o oposto a reduz.</p>
    `,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "Moeda, juros, investimento, produto",
  },
  {
    kicker: '5.1', title: "Fechando um hiato", sub: "qual política, quanto e com que rapidez",
    body: `
      <p class="lede">A política é escolhida pelo hiato: expansionista para um hiato recessivo, contracionista para um hiato inflacionário.</p>
      <p>À esquerda, o produto é ${d(R.y)}, abaixo do pleno emprego de ${d(EC.yf)}: um <b>hiato recessivo</b> de ${d(EC.yf - R.y)}, com desemprego acima da taxa natural. Fechá-lo exige um deslocamento da AD de ${d(M.AD_SHIFT)}, maior que o hiato, porque o nível de preços sobe no caminho. Com PMC ${CH.mpc}, isso equivale a ${d(DG)} a mais em gastos do governo (× ${M.MULT}) ou a um corte de impostos de ${d(DT)} (× ${TAXM}, o multiplicador de impostos, que é menor porque parte do corte de impostos é poupada).</p>
      <p>À direita, o produto é ${d(B.y)}: um <b>hiato inflacionário</b>. A política contracionista (menor <i>G</i>, impostos maiores, uma venda no mercado aberto) desloca a AD para a esquerda, e o nível de preços cai de ${B.p} para ${EC.p0}.</p>
      <p><b>Combinações de políticas.</b> As duas podem ser combinadas. Ambas expansionistas: a AD sobe com certeza, mas a taxa de juros é incerta (a expansão fiscal aumenta a demanda por moeda e a taxa; a expansão monetária a reduz). Fiscal expansionista com monetária contracionista: a taxa de juros sobe com certeza, e a variação da AD é incerta.</p>
      <p><b>Defasagens.</b> A política age tarde. Leva tempo para ver um problema nos dados (uma <b>defasagem de reconhecimento</b>), para decidir e aprovar uma política (o Congresso é lento; o Federal Open Market Committee se reúne oito vezes por ano) e para os gastos reagirem. Um estímulo que chega depois que a economia já se recuperou a empurra para um hiato inflacionário. Os <b>estabilizadores automáticos</b> (imposto de renda, seguro-desemprego) agem sem defasagem de decisão.</p>
    `,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "Movendo a AD até o pleno emprego",
  },
  {
    kicker: '5.2', title: "A curva de Phillips", sub: "a relação de curto prazo entre inflação e desemprego",
    body: `
      <p class="lede">A <b>curva de Phillips de curto prazo</b> (SRPC) mostra uma relação negativa entre a taxa de inflação e a taxa de desemprego.</p>
      <p>É o modelo AD–AS visto de outro modo. À esquerda, a AD oscila para a direita e para a esquerda ao longo de uma SRAS parada. À direita, a mesma economia é representada como desemprego contra inflação.</p>
      <ul>
        <li>A AD se desloca para a direita: o PIB real sobe para ${d(ph.y)}, as empresas contratam, o desemprego cai para ${pc(ph.u, 1)} e os preços sobem mais rápido: inflação ${pc(ph.pi, 1)}. Um movimento <b>para cima e para a esquerda ao longo</b> da SRPC.</li>
        <li>A AD se desloca para a esquerda: produto ${d(pl.y)}, desemprego ${pc(pl.u, 1)}, inflação ${pc(pl.pi, 1)}. Um movimento <b>para baixo e para a direita ao longo</b> dela.</li>
      </ul>
      <p>Assim, uma <b>mudança na AD é um movimento ao longo da SRPC</b>. A política expansionista compra menos desemprego com mais inflação, no curto prazo.</p>
      <p>A <b>curva de Phillips de longo prazo</b> (LRPC) é vertical na <b>taxa natural de desemprego</b>, aqui ${pc(EC.un)}: desemprego friccional mais estrutural, a taxa no produto de pleno emprego. É a LRAS deste gráfico. Onde a SRPC a cruza, a inflação é igual à inflação que as pessoas esperam (${pc(EC.pe)} aqui).</p>
      <p>Na prova, nomeie os eixos (taxa de desemprego, taxa de inflação), as curvas (SRPC, LRPC) e a taxa natural no eixo horizontal.</p>
    `,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "a AD se desloca; a economia desliza ao longo da SRPC",
  },
  {
    kicker: '5.2', title: "Expectativas e o longo prazo", sub: "por que a troca entre inflação e desemprego não dura",
    body: `
      <p class="lede">A SRPC se desloca quando a <b>inflação esperada</b> muda ou quando a oferta agregada sofre um choque. No longo prazo, a economia volta à taxa natural, com a inflação que as pessoas passaram a esperar.</p>
      <p>A figura mostra quatro etapas, as mesmas nos dois gráficos:</p>
      ${tbl(['', "PIB real", "nível de preços", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: a política expansionista desloca a AD para a direita. Ao longo da SRPC<sub>1</sub>, o desemprego cai para ${pc(P.B.u)} e a inflação sobe para ${pc(P.B.pi)}.</li>
        <li><b>B → C</b>: os trabalhadores passam a esperar inflação de ${pc(M.EXP.pe1)} e conseguem salários nominais mais altos. A SRAS se desloca para a esquerda, de volta ao pleno emprego, com um nível de preços mais alto; a SRPC se desloca para cima (para a direita) até a SRPC<sub>2</sub>. O desemprego volta a ${pc(EC.un)}, e a inflação continua em ${pc(P.C.pi)}.</li>
        <li><b>C → D</b>: a política contracionista faz a AD recuar. Ao longo da SRPC<sub>2</sub>, o desemprego sobe para ${pc(P.D.u)} enquanto a inflação cai para ${pc(P.D.pi)}: a <b>desinflação</b> custa uma recessão.</li>
        <li><b>D → A</b>: as expectativas caem, a SRAS se desloca para a direita e a SRPC volta a se deslocar para baixo.</li>
      </ul>
      <p>Assim, a LRPC é vertical: no longo prazo, a política que desloca a AD altera apenas a inflação, não o desemprego.</p>
      <p>Um <b>choque de oferta negativo</b> (um salto nos preços do petróleo) desloca a SRAS para a esquerda e a SRPC para a direita: mais inflação e mais desemprego ao mesmo tempo, a <b>estagflação</b>, como nos choques do petróleo de 1973–74 e 1978–79. Uma mudança na própria taxa natural (por exemplo, melhor combinação entre vagas e trabalhadores) desloca a LRPC.</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "Crescimento da moeda e inflação", sub: "a teoria quantitativa da moeda",
    body: `
      <p class="lede">No longo prazo, a inflação é causada pelo crescimento da oferta de moeda acima do crescimento do produto real.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> é a oferta de moeda; <i>V</i>, a <b>velocidade de circulação da moeda</b>, é quantas vezes por ano cada dólar é gasto em bens finais; <i>P</i> é o nível de preços; <i>Q</i> é o produto real, de modo que <i>P</i> × <i>Q</i> é o PIB nominal. A equação é verdadeira por definição: a velocidade é medida como PIB nominal ÷ <i>M</i>. Em uma economia hipotética, ${d(Q.m0)} de moeda e um PIB nominal de ${d(Q.m0 * Q.v)} resultam em <i>V</i> = ${Q.v}.</p>
      <p>A <b>teoria quantitativa da moeda</b> acrescenta duas hipóteses: a velocidade é estável e, no longo prazo, o produto real é determinado por fatores reais (trabalho, capital, tecnologia) no pleno emprego, e não pela moeda. Então <i>P</i> deve acompanhar <i>M</i>.</p>
      <p>Na figura, a oferta de moeda dobra para ${d(2 * Q.m0)}. A placa azul (<i>M</i> × <i>V</i>) dobra de área, então a vermelha (<i>P</i> × <i>Q</i>) também precisa dobrar. Por um tempo, o produto fica acima do potencial (${d(QS.q)}, nível de preços ${QS.p.toFixed(2)}): a moeda não é neutra no curto prazo. Depois, o produto volta a ${d(Q.q0)} e só o nível de preços mudou: de ${Q.p0.toFixed(2)} para ${(2 * Q.p0).toFixed(2)}.</p>
      <p>Essa é a <b>neutralidade da moeda no longo prazo</b>: mudanças na oferta de moeda alteram variáveis nominais (preços, salários nominais, PIB nominal), mas não as reais (PIB real, desemprego, taxa de juros real).</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "Dobre M e, no longo prazo, P dobra",
  },
  {
    kicker: '5.3', title: "Crescimento da moeda, em taxas", sub: "da teoria quantitativa à taxa de inflação",
    body: `
      <p class="lede">Escrita em taxas de crescimento, a equação quantitativa mostra qual inflação uma dada taxa de crescimento da moeda traz.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>As barras à direita: se a oferta de moeda cresce ${pc(M.RATES.m)} ao ano, a velocidade é constante (${pc(M.RATES.v)}) e o PIB real cresce ${pc(M.RATES.y)}, então a inflação é de cerca de ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}. Um crescimento da moeda em linha com o crescimento real mantém os preços mais ou menos estáveis; um crescimento da moeda acima disso é inflação.</p>
      <p>A <b>hiperinflação</b>, inflação de centenas ou milhares de por cento ao ano, sempre veio acompanhada de um governo que imprime moeda para pagar seus gastos quando não consegue arrecadar ou tomar emprestado o suficiente.</p>
      <p>A inflação esperada também entra nas taxas de juros: a taxa de juros nominal é aproximadamente a taxa real mais a inflação esperada. No longo prazo, um crescimento mais rápido da moeda significa taxas de juros nominais mais altas, não mais baixas; a queda das taxas no curto prazo (5.1) não dura.</p>
      <p>Duas ressalvas. Na prática, a velocidade não é fixa; ela muda com a tecnologia financeira e com as taxas de juros, então a relação entre moeda e preços é frouxa de um ano para o outro. A teoria trata do longo prazo.</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "Crescimento da moeda menos crescimento do produto",
  },
  {
    kicker: '5.4', title: "Déficits do governo e dívida nacional", sub: "um fluxo e o estoque que ele enche",
    body: `
      <p class="lede">Um <b>déficit orçamentário</b> é o valor pelo qual os gastos de um governo superam sua arrecadação de impostos em um ano. A <b>dívida nacional</b> é o total que ele deve: todos os déficits passados, menos eventuais superávits.</p>
      ${tbl(['', "um ano", "ao longo do tempo"], [["déficit ou superávit", "um <b>fluxo</b>: por ano", "aumenta ou reduz a dívida"], ["dívida nacional", "um <b>estoque</b>: em um momento", "o acúmulo de empréstimos"]])}
      <p>Na figura, um governo hipotético começa com uma dívida de ${d(D.d0)}. O déficit de cada ano é um bloco vermelho despejado no tanque; no ano ${SUR + 1}, ele tem um <b>superávit</b> de ${d(-D.def[SUR])} (azul), e a dívida diminui. Após ${D.def.length} anos, a dívida é ${d(M.DEBT_END)}: ${d(D.d0)} mais a soma dos déficits menos o superávit.</p>
      <p>Um déficit é financiado por empréstimos: o Tesouro vende títulos (títulos do Tesouro) ao público, a bancos e a compradores estrangeiros. A dívida é o conjunto desses títulos em circulação e gera <b>juros</b>, que são, por sua vez, gasto do governo. Observação: o governo federal dos EUA teve superávit pela última vez em 2001 e registra déficit todos os anos desde então.</p>
      <p>Os déficits aumentam nas recessões sem nenhuma nova lei: a arrecadação cai e as transferências sobem (estabilizadores automáticos). Um déficit <b>estrutural</b>, que permanece no pleno emprego, é o tipo que faz a dívida crescer mais rápido que a economia. O que importa para o peso da dívida é ela em relação à economia que a sustenta, a razão dívida/PIB, e aquilo que o empréstimo financiou.</p>`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "Os déficits enchem a dívida",
  },
  {
    kicker: '5.5', title: "Efeito deslocamento (crowding out)", sub: "empréstimos do governo e a taxa de juros real",
    body: `
      <p class="lede"><b>Efeito deslocamento (crowding out)</b>: o endividamento do governo eleva a taxa de juros real, e o investimento privado cai.</p>
      <p>O governo financia seu déficit no <b>mercado de fundos emprestáveis</b>. Na figura, ele toma emprestado ${d(M.LF.bMax)}:</p>
      <ol>
        <li>A demanda por fundos emprestáveis se desloca para a direita em ${d(M.LF.bMax)} (canto superior esquerdo).</li>
        <li>A taxa de juros real sobe de ${pc(LF0.r, 1)} para ${pc(LF1.r, 1)} (azul).</li>
        <li>A quantidade de fundos emprestados sobe de ${d(LF0.q)} para ${d(LF1.q)}: a taxa mais alta atrai mais poupança.</li>
        <li>Mas os tomadores privados, diante da taxa mais alta, reduzem o que tomam: o investimento privado cai de ${d(LF0.inv)} para ${d(LF1.inv)} (canto superior direito). ${d(LF0.inv - LF1.inv)} do investimento é deslocado.</li>
      </ol>
      <p>O mesmo resultado costuma ser desenhado de outra forma: um déficit é poupança pública negativa, então a poupança nacional cai e a <b>oferta</b> de fundos emprestáveis se desloca para a esquerda. Os dois gráficos mostram uma taxa de juros real mais alta e menos investimento privado; desenhe o que a questão descrever e seja consistente.</p>
      <p>Uma alta da taxa de juros real também atrai capital estrangeiro, o que valoriza a moeda e reduz as exportações líquidas (Capítulo 6).</p>
      <p>O efeito deslocamento compensa em parte uma política fiscal expansionista: o deslocamento da AD é menor do que o multiplicador sozinho daria. Ele é pequeno em uma recessão profunda, quando o crédito privado é fraco e há poupança ociosa; é maior perto do pleno emprego.</p>`,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "O endividamento eleva a taxa de juros real",
  },
  {
    kicker: '5.5', title: "O custo de longo prazo do efeito deslocamento", sub: "menos capital, crescimento mais lento",
    body: `
      <p class="lede">O investimento é o que constrói o estoque de capital. Deslocar investimento hoje significa menos capital e menos produto depois.</p>
      <p>Siga a cadeia até o fim: um déficit → taxa de juros real mais alta → menos investimento privado → um estoque menor de capital físico → crescimento mais lento do produto potencial: a LRAS se desloca para a direita mais devagar do que teria se deslocado.</p>
      <p>O gráfico inferior é ilustrativo. Sem o déficit, o produto potencial cresce ${pc(G1, 1)} ao ano e chega a ${d(Y20a)} após ${M.LF.years} anos. Se os ${d(LF0.inv - LF1.inv)} de investimento deslocado reduzem o crescimento para ${pc(G2, 1)}, ele chega a ${d(Y20b)}: ${d(Y20a - Y20b)} a menos, todos os anos a partir daí. Pequenas diferenças nas taxas de crescimento se acumulam (5.6).</p>
      <p>Três fatores podem mudar esse veredito:</p>
      <ul>
        <li><b>O que o empréstimo financia.</b> Gastos em capital público (estradas, pesquisa) ou em capital humano (educação) podem elevar a produtividade o suficiente para compensar o capital privado perdido.</li>
        <li><b>O estado da economia.</b> Com recursos ociosos, o efeito deslocamento é pequeno; o endividamento pode elevar o produto sem deslocar muito investimento.</li>
        <li><b>O peso dos juros.</b> Uma dívida maior significa pagamentos de juros maiores, que os contribuintes futuros financiam e que deixam menos espaço nos orçamentos futuros.</li>
      </ul>`,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "Menos investimento, uma trajetória mais baixa",
  },
  {
    kicker: '5.6', title: "Crescimento econômico", sub: "mais capacidade: a PPC e a LRAS se deslocam para fora",
    body: `
      <p class="lede">O <b>crescimento econômico</b> é um aumento sustentado do PIB real per capita, à medida que a capacidade de produção da economia aumenta.</p>
      <p>Suas fontes são os recursos da economia e o quanto ela os usa bem:</p>
      <ul>
        <li><b>Capital físico</b>: máquinas, prédios, estradas, as ferramentas que os trabalhadores usam.</li>
        <li><b>Capital humano</b>: o conhecimento e as habilidades dos trabalhadores, vindos da educação e do treinamento.</li>
        <li><b>Tecnologia</b>: formas melhores de combinar insumos, vindas da pesquisa e da invenção.</li>
        <li>Também os recursos naturais e o tamanho da força de trabalho.</li>
      </ul>
      <p>A <b>produtividade</b>, o produto por trabalhador (ou por hora trabalhada), é a chave: mais capital por trabalhador, mais qualificação e melhor tecnologia a aumentam, e é ela que permite ao PIB real per capita crescer.</p>
      <p>O crescimento aparece em dois gráficos. A <b>curva de possibilidades de produção</b> se desloca para fora. A <b>LRAS se desloca para a direita</b>: na figura, cada uma das três fontes acrescenta ${pc(100 * M.GR.each)} de capacidade, e o produto potencial vai de ${d(EC.yf)} a ${d(EC.yf * KMAX)}.</p>
      <p>Não confunda crescimento com ciclo econômico. A recuperação de uma recessão leva a economia de dentro da PPC até a sua borda, e de volta para a LRAS; o crescimento desloca a própria PPC e a própria LRAS.</p>
      <p>As escolhas feitas agora impulsionam o crescimento: uma economia que produz mais bens de capital hoje (um ponto mais alto na sua PPC) abre mão de consumo agora e terá uma PPC mais afastada depois.</p>`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "A PPC e a LRAS se deslocam para fora",
  },
  {
    kicker: '5.6', title: "As taxas de crescimento se acumulam", sub: "a regra de 70",
    body: `
      <p class="lede">O crescimento é cumulativo: o crescimento de cada ano é aplicado a uma base maior. Pequenas diferenças nas taxas de crescimento viram grandes diferenças no padrão de vida.</p>
      <p>A <b>taxa de crescimento</b> do PIB real per capita é sua variação percentual de um ano para o seguinte. O PIB real per capita cresce aproximadamente à taxa de crescimento do PIB real menos a taxa de crescimento da população.</p>
      <p>A <b>regra de 70</b> estima quanto tempo uma quantidade leva para dobrar:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["de crescimento ao ano", "regra de 70", 'exactly', `após ${M.R70.years} anos`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>A figura traça as três ao longo de ${M.R70.years} anos, com uma bola em cada duplicação. Com ${pc(M.R70.g[0])}, o PIB real per capita dobra uma vez na vida; com ${pc(M.R70.g[2], 1)}, dobra três vezes ou mais.</p>
      <p>A regra vale também para qualquer outra coisa que cresça a uma taxa constante: preços a uma taxa de inflação constante (a 7%, o nível de preços dobra em cerca de ${M.rule70(7).toFixed(0)} anos) ou poupança a uma taxa de juros constante.</p>`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "Dobrar, e dobrar de novo",
  },
  {
    kicker: '5.7', title: "Política pública e crescimento econômico", sub: "políticas que aumentam a capacidade",
    body: `
      <p class="lede">Políticas que aumentam a produtividade, ou os incentivos a trabalhar, poupar e investir, deslocam a LRAS para a direita. Costumam ser chamadas de políticas <b>de oferta</b>.</p>
      <ul>
        <li><b>Investimento em capital humano</b>: educação pública, treinamento profissional, auxílio estudantil.</li>
        <li><b>Infraestrutura</b>: estradas, portos, banda larga, redes elétricas: capital público que torna o capital privado mais produtivo.</li>
        <li><b>Pesquisa e desenvolvimento</b>: pesquisa pública e subsídios ou créditos fiscais para pesquisa privada.</li>
        <li><b>Incentivos a poupar e investir</b>: impostos menores sobre a poupança ou o investimento, um <b>crédito fiscal ao investimento</b>; alíquotas marginais menores sobre a renda, para aumentar a recompensa de trabalhar (o tamanho desses efeitos é debatido).</li>
        <li><b>Instituições</b>: direitos de propriedade seguros, contratos exigíveis e regras estáveis, que fazem o investimento de longo prazo valer a pena.</li>
      </ul>
      <p>Essas políticas atuam nos dois lados do modelo. Na figura, o próprio gasto eleva primeiro a AD (azul): o produto sobe a ${d(M.POL1.y)} e o nível de preços a ${M.POL1.p}, acima do pleno emprego. À medida que o novo capital, as novas habilidades e a nova tecnologia entram em uso, a LRAS e a SRAS se deslocam para a direita em ${d(M.POL.dyf)}, e a economia se estabiliza em ${d(M.POL2.y)}, com o nível de preços de volta a ${M.POL2.p}.</p>
      <p>Esse é o contraste com a política de demanda: deslocar apenas a AD aumenta o produto no curto prazo e apenas os preços no longo prazo. Deslocar a LRAS aumenta o produto de forma permanente, e pode fazê-lo sem inflação.</p>
      <p>As políticas têm custo: impostos para pagá-las agora ou endividamento que pode expulsar o investimento privado (5.5). Se uma política eleva o crescimento no saldo final depende de quão produtivo é aquilo que ela financia.</p>`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "Primeiro a demanda, depois a capacidade",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["PIB real", d(q.y)], ["nível de preços", q.p.toFixed(1)], ["hiato do produto", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["inflação esperada", pc(p.pe, 1)]];
const asText = "A SRAS é inclinada para cima: com os salários nominais fixos por um tempo, preços maiores tornam lucrativo produzir mais. A LRAS é vertical no produto de pleno emprego: no longo prazo, o produto é determinado pelos recursos e pela tecnologia.";
export const PLATES = {
  ms: { text: "A oferta de moeda, definida pelo banco central. A compra de títulos em operações de mercado aberto aumenta as reservas dos bancos, e a oferta de moeda sobe: a MS se desloca para a direita.", facts: s => { const c = ch(s); return [["oferta de moeda", d(c.m)], ["taxa de juros", pc(c.i, 2)]]; } },
  md: { text: "Demanda por moeda: a quantidade de moeda que as pessoas querem manter. Uma taxa de juros nominal maior torna mais caro manter moeda, então menos moeda é mantida.", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "Demanda por investimento: as empresas investem em projetos que rendem mais que a taxa de juros. Uma taxa menor faz mais projetos valerem a pena.", facts: s => { const c = ch(s); return [["taxa enfrentada", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "A taxa de juros definida no mercado monetário é a taxa que as empresas enfrentam ao tomar empréstimos para investir: ela leva a política monetária até os gastos.", facts: s => [["taxa de juros", pc(ch(s).i, 2)]] },
  ad: { text: "Demanda agregada. Mais investimento, multiplicado pelo consumo, desloca a AD para a direita na variação dos gastos vezes o multiplicador.", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["deslocamento total", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["produto de pleno emprego", d(EC.yf)]] },
  gapL: { text: "Um hiato recessivo: produto abaixo do pleno emprego. Uma política fiscal ou monetária expansionista desloca a AD para a direita.", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["produto de pleno emprego", d(EC.yf)]] },
  gapR: { text: "Um hiato inflacionário: produto acima do pleno emprego, com preços subindo. Uma política contracionista desloca a AD para a esquerda.", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["produto de pleno emprego", d(EC.yf)]] },
  philAD: { text: "A AD oscilando para a direita e para a esquerda: o que fazem as políticas expansionista e contracionista no curto prazo.", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["produto de pleno emprego", d(EC.yf)]] },
  philSRPC: { text: "A curva de Phillips de curto prazo, para uma dada taxa de inflação esperada. Mudanças na AD movem a economia ao longo dela.", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "A curva de Phillips de longo prazo: vertical na taxa natural de desemprego, em que a economia está no produto de pleno emprego.", facts: () => [["taxa natural", pc(EC.un)]] },
  expectAD: { text: "AD: para a direita de A a B, de volta de C a D.", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "A SRAS se desloca para a esquerda quando trabalhadores e empresas passam a esperar preços maiores (B → C), e de volta para a direita quando as expectativas caem (D → A). A linha cinza é onde ela começou.", facts: s => [['point', ex(s).at], ["nível de preços", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "A SRPC se desloca para cima quando a inflação esperada sobe e para baixo quando ela cai. Ela cruza a LRPC na taxa de inflação esperada.", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "Vertical na taxa natural: no longo prazo, o desemprego volta para cá, qualquer que seja a taxa de inflação.", facts: () => [["taxa natural", pc(EC.un)]] },
  mv: { text: "Moeda vezes velocidade: o total gasto em bens finais em um ano. Largura M, altura V.", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "O nível de preços vezes o produto real: o PIB nominal. Largura Q, altura P. Sua área é sempre igual a M × V.", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "A equação quantitativa em taxas de crescimento: %ΔM + %ΔV ≈ %ΔP + %ΔY.", facts: () => [["crescimento da moeda", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["crescimento real", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "O saldo orçamentário de cada ano: um déficit (gasto acima da receita) ou, em um ano, um superávit. Um fluxo, medido por ano.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["déficits, todos os anos", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "A dívida nacional: o estoque de títulos do governo em circulação, a soma dos déficits passados menos os superávits.", facts: s => [["dívida atual", d(db(s).debt)], ["no início", d(D.d0)], ["após 8 anos", d(M.DEBT_END)]] },
  year: { text: "O endividamento deste ano, somado à dívida. Um superávit paga parte dela.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "todos os anos incluídos"]]; } },
  lf: { text: "Demanda por fundos emprestáveis: tomadores privados, mais o governo quando tem déficit. O endividamento dele desloca a demanda para a direita.", facts: s => { const c = cr(s); return [["endividamento do governo", d(c.b)], ["taxa de juros real", pc(c.r, 2)], ["fundos emprestados", d(c.q)]]; } },
  lfS: { text: "A oferta de fundos emprestáveis: a poupança. Mais é poupado e emprestado a uma taxa de juros real maior.", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "Demanda por investimento privado. Com a taxa real maior, as empresas tomam menos empréstimos: o investimento é expulso (efeito crowding out).", facts: s => { const c = cr(s); return [["investimento privado", d(c.inv)], ["efeito deslocamento (crowding out)", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "A taxa de juros real, a mesma para todo tomador no mercado.", facts: s => [["taxa real", pc(cr(s).r, 2)]] },
  paths: { text: "Produto potencial ao longo de 20 anos, ilustrativo: cinza sem o déficit, vermelho com o investimento que ele expulsa.", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`após ${M.LF.years} anos`, d(M.pathY(c.b, M.LF.years))], ["sem o déficit", d(Y20a)]]; } },
  ppc: { text: "A curva de possibilidades de produção: o máximo que a economia pode produzir de bens de capital e bens de consumo. O crescimento a empurra para fora.", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "Três fontes de crescimento, somadas uma após a outra: capital físico, capital humano, tecnologia.", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "Oferta agregada de longo prazo, vertical no produto potencial. O crescimento a desloca para a direita.", facts: s => [["produto potencial", d(EC.yf * gr(s).k)]] },
  slow: { text: `Crescimento de ${M.R70.g[0]}% ao ano: dobra em cerca de ${M.rule70(M.R70.g[0]).toFixed(0)} anos.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `Crescimento de ${M.R70.g[1]}% ao ano: dobra em cerca de ${M.rule70(M.R70.g[1]).toFixed(0)} anos.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `Crescimento de ${M.R70.g[2]}% ao ano: dobra em cerca de ${M.rule70(M.R70.g[2]).toFixed(0)} anos.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "Os anos até agora: cada curva é o PIB real per capita, como múltiplo do valor inicial.", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "AD, elevada primeiro pelo gasto em estradas, escolas e pesquisa.", facts: s => eqFacts(po(s)) },
  polAS: { text: "LRAS e SRAS, deslocadas para a direita à medida que o novo capital, as novas habilidades e a nova tecnologia aumentam a capacidade. As linhas cinza são onde elas começaram.", facts: s => { const p = po(s); return [["produto potencial", d(p.yf)], ["PIB real", d(p.y)], ["nível de preços", p.p.toFixed(1)]]; } },
};

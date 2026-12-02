// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `US$${Math.abs(v)} bilhões`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>País, um ano (bilhões de dólares)</th><th>crédito +</th><th>débito −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>conta corrente (CC)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>conta de capital e financeira (CCF)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Economia aberta: comércio e finanças internacionais", sub: "o balanço de pagamentos, as taxas de câmbio e os fluxos de capital",
    body: `
      <p class="lede">Nenhuma economia é fechada. Ela vende para o resto do mundo, compra dele, toma emprestado e empresta, e cada um desses pagamentos passa de uma moeda para outra.</p>
      <p>A figura é o registro de um ano desses pagamentos para o <b>País</b>, uma economia hipotética cuja moeda é o dólar. O dinheiro que entra é um crédito, à direita; o dinheiro que sai é um débito, à esquerda. O País gasta mais no exterior em bens, serviços e transferências do que ganha lá: um déficit em conta corrente de ${b(M.CA)}, em vermelho. Ele paga a diferença vendendo ativos a estrangeiros: um superávit na conta de capital e financeira de ${b(M.CFA)}, em azul. Os dois somam zero, todo ano, em todos os países.</p>
      <p>O capítulo segue o dinheiro: o <b>balanço de pagamentos</b> (6.1), a <b>taxa de câmbio</b> que dá o preço de uma moeda em outra (6.2), o mercado que a determina (6.3), o que move esse mercado (6.4), o que uma moeda mais cara ou mais barata faz com as exportações líquidas e a demanda agregada (6.5) e como uma mudança nas taxas reais de juros envia capital financeiro através das fronteiras e põe toda a cadeia em movimento (6.6).</p>
      <p>Esta unidade vale de 10 a 13% do exame de AP Macroeconomics. Seu gráfico, o mercado de câmbio, é um que você precisa saber desenhar.</p>`,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "Todo pagamento, de entrada e de saída",
  },
  {
    kicker: '6.1', title: "A conta corrente", sub: "comércio, renda e transferências",
    body: `
      <p class="lede">O <b>balanço de pagamentos</b> (BP) registra todas as transações de um país com o resto do mundo em um período, geralmente um ano. Tem duas partes: a conta corrente e a conta de capital e financeira.</p>
      <p>Toda transação que traz dinheiro para o país é um <b>crédito</b> (+); toda transação que envia dinheiro para fora é um <b>débito</b> (−).</p>
      <p>A <b>conta corrente</b> (CC) registra três coisas:</p>
      <ul>
        <li>As <b>exportações líquidas</b> de bens e serviços, o <b>saldo comercial</b>: exportações (créditos) menos importações (débitos). País: ${V.x} − ${-V.m} = ${sg(M.NX0)}, um déficit comercial.</li>
        <li>A <b>renda líquida do exterior</b>: juros, dividendos e salários que os residentes do País ganham no exterior, menos o que os estrangeiros ganham no País. País: ${sg(V.inc)}.</li>
        <li>As <b>transferências unilaterais líquidas</b>: pagamentos de mão única, sem compra de nada, como o dinheiro que trabalhadores enviam à família no exterior, presentes e ajuda externa. País: ${sg(V.tr)}.</li>
      </ul>
      <p>Assim, a conta corrente do País é ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>, um déficit. O saldo comercial é só parte da conta corrente, e cada um dos dois pode ter superávit ou déficit.</p>
      <p>Classifique pelo destino do dinheiro. Uma loja francesa comprando jeans do País: um crédito na CC (uma exportação). Uma família do País comprando um carro alemão: um débito na CC (uma importação). Uma trabalhadora do País enviando dinheiro para os pais no México: um débito na CC (uma transferência).</p>`,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "Comércio, renda, transferências",
  },
  {
    kicker: '6.1', title: "A conta de capital e financeira", sub: "ativos comprados e vendidos além da fronteira",
    body: `
      <p class="lede">A <b>conta de capital e financeira</b> (CCF) registra as transferências de capital financeiro e as compras e vendas de ativos entre países.</p>
      <p>Os ativos são ações, títulos, depósitos bancários, imóveis e empresas inteiras (uma empresa estrangeira construindo uma fábrica é <b>investimento externo direto</b>). Nenhum bem cruza a fronteira, mas o dinheiro cruza, então vale a mesma regra:</p>
      <ul>
        <li>Um estrangeiro compra um ativo do País: o dinheiro entra, um <b>crédito</b>, uma <b>entrada de capital financeiro</b>. Um banco japonês comprando títulos do governo do País é um exemplo.</li>
        <li>Um residente do País compra um ativo estrangeiro: o dinheiro sai, um <b>débito</b>, uma <b>saída de capital financeiro</b>. Uma empresa do País comprando uma fábrica no México é um exemplo.</li>
      </ul>
      <p>O País vendeu ${b(V.in)} em ativos a estrangeiros e comprou ${b(V.out)} em ativos estrangeiros: sua CCF é ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>, um superávit, uma entrada líquida de capital. Um déficit na CCF é uma saída líquida.</p>
      <p>Separe o ativo do que ele rende. Comprar um título estrangeiro é um débito na CCF; os juros que ele paga a cada ano depois são um crédito na CC (renda do exterior).</p>
      <p>As compras e vendas de moeda estrangeira por um banco central (reservas oficiais) também são transações com ativos: o Bureau of Economic Analysis (BEA) dos EUA as registra em sua conta financeira e, no curso AP, cujo balanço de pagamentos tem apenas a CC e a CCF, elas pertencem à CCF. O BEA divulga uma pequena conta de capital separada e uma conta financeira; o curso AP as combina em uma só.</p>`,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "Ativos vendidos, ativos comprados",
  },
  {
    kicker: '6.1', title: "Por que as contas se equilibram", sub: "CA + CFA = 0",
    body: `
      <p class="lede">A soma de todos os créditos é igual à soma de todos os débitos. Um déficit em conta corrente é sempre compensado por um superávit da conta de capital e financeira do mesmo tamanho, e vice-versa.</p>
      ${bopTable}
      <p>Os créditos do País somam ${M.CREDITS} e seus débitos ${M.DEBITS}: CC + CCF = ${sg(M.CA)} + ${M.CFA} = 0. Na figura, o total acumulado, levado linha a linha, termina onde começou, em zero.</p>
      <p>Por que tem de ser assim: o País pagou ${b(V.m)} por importações. Os estrangeiros que receberam esses dólares precisam fazer algo com eles. Compram as exportações do País (um crédito na CC) ou seus ativos (um crédito na CCF). Dólares gastos em ativos do País são dólares não gastos em seus bens; assim, quanto mais o País toma emprestado e vende ativos no exterior, mais pode importar além de suas exportações.</p>
      <p>Para calcular: CC = exportações líquidas + renda líquida do exterior + transferências líquidas. Como CC + CCF = 0, se uma questão dá a CC, a CCF é o seu oposto. Os dados medidos nunca somam exatamente zero: o BEA divulga uma discrepância estatística para o que escapa.</p>
      <p>Um caso real: os Estados Unidos têm déficit em conta corrente todos os anos desde ${M.US.lastSurplus + 1}; em 2024 foi de cerca de US$${(M.US.deficit2024 / 1000).toFixed(1)} trilhões (BEA). Ele é compensado por uma entrada financeira líquida: estrangeiros comprando ativos dos EUA, como títulos do Tesouro e ações, em termos líquidos.</p>`,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "De volta a zero",
  },
  {
    kicker: '6.2', title: "Taxas de câmbio", sub: "o preço de uma moeda em outra",
    body: `
      <p class="lede">No mercado de câmbio, uma moeda é trocada por outra. O preço de uma moeda em termos da outra é a <b>taxa de câmbio</b>.</p>
      <p>Se um dólar é trocado por ${eu(M.EX.e1)}, a taxa de câmbio é ${M.EX.e1.toFixed(2)} <b>euros por dólar</b>: o preço de um dólar, em euros. A mesma taxa invertida é o preço de um euro em dólares: 1 ÷ ${M.EX.e1.toFixed(2)} = ${us(1 / M.EX.e1)} por euro. Leia as unidades: a moeda depois de <i>por</i> é a que está sendo precificada.</p>
      <p>Uma moeda <b>se aprecia</b> quando se torna mais valiosa em termos da outra: compra mais dela. Ela <b>se deprecia</b> quando compra menos.</p>
      <p>A figura acompanha um ano hipotético. Em cima, o preço de um dólar sobe de ${eu(M.eAtMonth(0))} para ${eu(M.eAtMonth(6))} e volta a cair: enquanto sobe, o dólar se aprecia. Embaixo, o preço de um euro em dólares se move no sentido oposto: enquanto o dólar se aprecia, o euro se deprecia. Uma moeda não pode se apreciar em relação a outra sem que a outra se deprecie em relação a ela.</p>
      <p>Onde as duas moedas flutuam, como o dólar e o euro, esses preços são determinados pela demanda e pela oferta no mercado de câmbio (6.3) e mudam a cada minuto.</p>`,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "O dólar em euros, o euro em dólares",
  },
  {
    kicker: '6.2', title: "Calculando com taxas de câmbio", sub: "preços além da fronteira e quanto uma moeda se moveu",
    body: `
      <p class="lede">Para dar o preço de um bem na outra moeda, multiplique ou divida pela taxa de câmbio, conforme as unidades exigirem.</p>
      <p>As calças jeans do país Home custam US$${M.TAGS.usGood}. Para um europeu, a ${eu(M.EX.e1)} por dólar, elas custam US$${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/US$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}. Se o dólar se aprecia para ${eu(M.EX.e2)}, as mesmas calças custam ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}.</p>
      <p>Um queijo europeu custa €${M.TAGS.euGood}. Para um comprador de Home, a ${eu(M.EX.e1)} por dólar, ele custa €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/US$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))}; depois que o dólar se aprecia, ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}.</p>
      <p>Assim, um dólar em apreciação torna os bens de Home mais caros no exterior e os bens estrangeiros mais baratos em Home: a etiqueta vermelha sobe, enquanto a azul cai. Esse é o item 6.5 inteiro em uma linha.</p>
      <p><b>Quanto variou?</b> O dólar foi de ${eu(M.EX.e1)} para ${eu(M.EX.e2)}: apreciou (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}. O euro foi de ${us(1 / M.EX.e1)} para ${us(1 / M.EX.e2)}: depreciou ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}. As duas porcentagens diferem, porque cada uma é medida a partir do seu próprio preço inicial.</p>
    `,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "Duas etiquetas de preço",
  },
  {
    kicker: '6.3', title: "O mercado de câmbio", sub: "demanda e oferta de uma moeda",
    body: `
      <p class="lede">O <b>mercado de câmbio</b> é onde as moedas são negociadas. Represente graficamente o mercado de uma moeda como qualquer outro mercado, com o preço, na outra moeda, no eixo vertical.</p>
      <p>O mercado de dólares: o eixo vertical é o preço de um dólar, em <b>euros por dólar</b>; o eixo horizontal é a <b>quantidade de dólares</b>.</p>
      <ul>
        <li>A <b>demanda por dólares</b> surge da demanda pelos bens, serviços e ativos financeiros de Home. Um europeu que compra jeans ou títulos de Home precisa antes comprar dólares. Ela é decrescente: quanto mais barato o dólar, mais baratos são os bens e ativos de Home para os europeus, e mais dólares eles querem.</li>
        <li>A <b>oferta de dólares</b> surge dos pagamentos que os residentes de Home fazem em outras moedas. Para comprar um queijo ou um título europeu, um comprador de Home vende dólares por euros. Ela é crescente: quanto mais caro o dólar, mais baratos são os bens europeus para Home, e mais dólares são oferecidos.</li>
      </ul>
      <p>Para Home, as duas se cruzam em <i>e</i>* = ${eu(E0.e)} por dólar, com ${b(E0.q)} negociados.</p>
      <p>Na prova, rotule tudo: os dois eixos (nomeando as duas moedas), <i>D</i><sub>$</sub> e <i>S</i><sub>$</sub>, e a taxa e a quantidade de equilíbrio, <i>e</i><sub>1</sub> e <i>Q</i><sub>1</sub>. O próprio exemplo do College Board desenha o mercado de euros: dólares por euro contra a quantidade de euros.</p>
    `,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "O mercado de dólares",
  },
  {
    kicker: '6.3', title: "Equilíbrio no mercado de câmbio", sub: "excedentes e escassez de uma moeda",
    body: `
      <p class="lede">Na <b>taxa de câmbio de equilíbrio</b>, a quantidade demandada de uma moeda é igual à quantidade ofertada. Em qualquer outra taxa há excedente ou escassez, e a taxa se move até que ele desapareça.</p>
      <p>Suponha que o dólar fosse negociado a ${eu(M.DISEQ.hi)}. Os residentes de Home ofereceriam ${b(Qs1)} por euros, mas os europeus só desejariam ${b(Qd1)}: um <b>excedente</b> de ${b(Qs1 - Qd1)}, a lacuna vermelha. Os vendedores de dólares aceitam menos euros por cada um, e a taxa cai para ${eu(E0.e)}.</p>
      <p>A ${eu(M.DISEQ.lo)}, os europeus desejariam ${b(Qd2)}, mas só seriam oferecidos ${b(Qs2)}: uma <b>escassez</b> de ${b(Qd2 - Qs2)}. Os compradores elevam o preço do dólar, de volta a ${eu(E0.e)}.</p>
      <p>Esta é uma taxa de câmbio <b>flexível</b> (flutuante): as forças de mercado a levam ao equilíbrio, como em qualquer mercado. Um governo que queira manter sua moeda em outra taxa precisa ele mesmo comprar ou vender a moeda para cobrir a diferença, usando suas reservas.</p>
    `,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "Caro demais, barato demais",
  },
  {
    kicker: '6.4', title: "Variações na demanda por uma moeda", sub: "e seu espelho no mercado da outra moeda",
    body: `
      <p class="lede">Tudo o que muda a quantidade de bens, serviços ou ativos de um país que os estrangeiros querem desloca a demanda por sua moeda e altera a taxa de câmbio de equilíbrio.</p>
      <p>A demanda por dólares <b>aumenta</b> (desloca-se para a direita) quando:</p>
      <ul>
        <li>os <b>gostos</b> dos europeus se voltam para os bens de Home;</li>
        <li>a <b>renda</b> da Europa sobe, e os europeus compram mais importações, inclusive bens de Home;</li>
        <li>o <b>nível de preços</b> de Home sobe mais devagar que o da Europa, e os bens de Home ficam relativamente mais baratos;</li>
        <li>a <b>taxa de juros real</b> de Home sobe em relação à da Europa, e os títulos de Home pagam relativamente mais (6.6);</li>
        <li>os agentes <b>esperam</b> que o dólar se aprecie e o compram agora.</li>
      </ul>
      <p>Na figura, a demanda por dólares aumenta ${b(M.FX.shift)} a cada taxa. O dólar <b>se aprecia</b> de ${eu(E0.e)} para ${eu(ED.e)}, e a quantidade negociada sobe de ${b(E0.q)} para ${b(ED.q)}.</p>
      <p>O mercado de euros, abaixo, conta a mesma história pelo outro lado. Para comprar dólares, os europeus vendem euros: a <b>oferta de euros</b> aumenta, e o euro <b>se deprecia</b>, de ${us(1 / E0.e)} para ${us(1 / ED.e)}. Quando uma questão pergunta sobre os dois mercados, desenhe os dois: um aumento na demanda por uma moeda é um aumento na oferta da outra.</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "Mais demanda por dólares",
  },
  {
    kicker: '6.4', title: "Variações na oferta de uma moeda", sub: "quando o país quer mais do exterior",
    body: `
      <p class="lede">Tudo o que muda a quantidade de bens, serviços ou ativos de outros países que os residentes de um país querem desloca a oferta de sua moeda.</p>
      <p>A oferta de dólares <b>aumenta</b> (desloca-se para a direita) quando os residentes de Home querem mais da Europa:</p>
      <ul>
        <li>a <b>renda</b> de Home sobe, e Home compra mais importações;</li>
        <li>os gostos de Home se voltam para bens europeus;</li>
        <li>o nível de preços de Home sobe mais rápido que o da Europa, e os bens europeus ficam relativamente mais baratos (a demanda por dólares também cai);</li>
        <li>a taxa de juros real da Europa sobe em relação à de Home, e os poupadores de Home compram títulos europeus.</li>
      </ul>
      <p>Na figura, a oferta de dólares aumenta ${b(M.FX.shift)}: o dólar <b>se deprecia</b> de ${eu(E0.e)} para ${eu(ES.e)}. No espelho, os compradores de Home demandam mais euros: a demanda por euros aumenta e o euro se aprecia, de ${us(1 / E0.e)} para ${us(1 / ES.e)}.</p>
      <p><b>Tarifas e cotas.</b> Se Home impõe uma tarifa ou uma cota aos bens europeus, Home compra menos deles e, portanto, oferta menos dólares: a oferta de dólares <b>diminui</b> (desloca-se para a esquerda) e o dólar se aprecia.</p>
      <p>Decida cada caso em duas etapas: quem agora quer comprar ou vender qual moeda e, depois, qual curva isso representa.</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "Mais oferta de dólares",
  },
  {
    kicker: '6.4', title: "Política e taxa de câmbio", sub: "as políticas monetária e fiscal também movem as moedas",
    body: `
      <p class="lede">As políticas fiscal e monetária alteram a demanda agregada, o produto, o nível de preços e as taxas de juros e, por meio deles, a taxa de câmbio.</p>
      <p><b>Política monetária.</b> Uma política contracionista (o banco central eleva sua taxa básica ou vende títulos) eleva as taxas de juros no curto prazo. Os ativos de Home pagam mais, então os estrangeiros compram mais deles: a demanda por dólares aumenta (e os poupadores de Home enviam menos ao exterior, então a oferta de dólares diminui). O dólar se aprecia. Uma política expansionista reduz as taxas de juros, e o dólar se deprecia.</p>
      <p><b>Política fiscal.</b> Uma política fiscal expansionista financiada por endividamento aumenta a demanda por fundos emprestáveis e a taxa de juros real: os poupadores estrangeiros compram títulos de Home, a demanda por dólares aumenta e o dólar se aprecia (acompanhado em 6.6). A política fiscal contracionista funciona no sentido oposto.</p>
      <table class="data"><tr><th>em Home</th><th>dólares</th><th>o dólar</th></tr>
        <tr><td>a taxa de juros real sobe</td><td>demanda ↑ (oferta ↓)</td><td>se aprecia</td></tr>
        <tr><td>o nível de preços sobe mais rápido que no exterior</td><td>demanda ↓, oferta ↑</td><td>se deprecia</td></tr>
        <tr><td>a renda sobe</td><td>oferta ↑</td><td>se deprecia</td></tr>
        <tr><td>tarifa sobre importações</td><td>oferta ↓</td><td>se aprecia</td></tr>
        <tr><td>a renda estrangeira sobe</td><td>demanda ↑</td><td>se aprecia</td></tr></table>
      <p>Uma expansão também eleva a renda de Home e, com ela, suas importações, uma força em sentido contrário. A menos que a questão aponte para esse canal, siga a taxa de juros.</p>
    `,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "O mesmo movimento, visto em euros",
  },
  {
    kicker: '6.5', title: "Taxas de câmbio e exportações líquidas", sub: "uma moeda mais cara vende menos no exterior",
    body: `
      <p class="lede">Quando uma moeda se aprecia, as exportações do país caem e as importações sobem, de modo que as exportações líquidas caem. Quando ela se deprecia, as exportações líquidas sobem.</p>
      <p>Um dólar mais caro torna os bens de Home mais caros para os europeus (os jeans em 6.2) e os bens europeus mais baratos para os compradores de Home. Os europeus compram menos bens de Home; Home compra mais da Europa.</p>
      <table class="data"><tr><th>euros por dólar</th><th>exportações</th><th>importações</th><th>exportações líquidas</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(Bilhões de dólares por ano, hipotético.) À medida que a taxa na figura oscila entre ${eu(M.NXRANGE.lo)} e ${eu(M.NXRANGE.hi)}, as exportações líquidas de Home oscilam entre ${sg(nx(M.NXRANGE.lo))} e ${sg(nx(M.NXRANGE.hi))}.</p>
      <p>Junte isso ao item 6.4: tudo o que faz uma moeda se apreciar reduz as exportações líquidas, e tudo o que a faz se depreciar as aumenta. Uma alta da renda estrangeira é uma exceção a observar: ela eleva diretamente a demanda pelas exportações de Home, mesmo com o dólar se apreciando.</p>
    `,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "Um dólar mais caro vende menos",
  },
  {
    kicker: '6.5', title: "Exportações líquidas e demanda agregada", sub: "a taxa de câmbio chega ao produto e aos preços",
    body: `
      <p class="lede">As exportações líquidas fazem parte da demanda agregada (<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>). Uma queda das exportações líquidas desloca a AD para a esquerda; um aumento a desloca para a direita.</p>
      <p>O deslocamento é maior que a variação das exportações líquidas: vendas de exportação perdidas são rendas perdidas, e isso reduz o consumo em seguida. Com uma propensão marginal a consumir de ${M.MPC}, o multiplicador dos gastos é 1 ÷ (1 − ${M.MPC}) = ${M.MULT}.</p>
      <p>Quando o dólar se aprecia para ${eu(M.NXRANGE.hi)}, as exportações líquidas do país Home caem ${b(nx(M.NXRANGE.hi))}, e a AD se desloca para a esquerda em ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))} em todos os níveis de preços. No curto prazo, o PIB real cai (para ${AD_DOWN.y.toFixed(0)} a partir de ${M.ADAS.yf} na figura), o nível de preços cai (para ${AD_DOWN.p.toFixed(1)} a partir de ${M.ADAS.p0}) e o desemprego aumenta.</p>
      <p>Uma depreciação faz o oposto: as exportações líquidas aumentam, a AD se desloca para a direita, e o produto e o nível de preços sobem. Um país em recessão recebe ajuda de uma moeda mais fraca; um país perto do pleno emprego recebe pressão inflacionária.</p>
      <p>Na prova, leve a cadeia até o fim que a questão pede: moeda → exportações líquidas → AD → produto real, nível de preços e desemprego.</p>`,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "As exportações líquidas deslocam a AD",
  },
  {
    kicker: '6.6', title: "Taxas de juros reais e fluxos de capital", sub: "a poupança vai para onde rende mais",
    body: `
      <p class="lede">O capital financeiro flui para o país com a taxa de juros real relativamente mais alta.</p>
      <p>Em uma economia aberta, os poupadores podem comprar ativos em qualquer lugar. Uma diferença nas taxas de juros reais entre países muda o valor relativo dos ativos nacionais e estrangeiros: quando a taxa real de Home sobe de ${M.R0.r}% para ${M.R1.r}% enquanto a da Europa não muda, os títulos de Home se tornam a melhor compra.</p>
      <p>Os poupadores europeus os compram, uma <b>entrada de capital financeiro</b> em Home: um crédito na conta capital e financeira de Home. Para pagar, eles precisam primeiro comprar dólares, então a <b>demanda por dólares aumenta</b> e o dólar <b>se aprecia</b>, aqui de ${eu(E0.e)} para ${eu(ED.e)}. (Os poupadores de Home também mantêm mais de sua poupança no país, então a oferta de dólares diminui, o que empurra no mesmo sentido.)</p>
      <p>Uma queda na taxa real relativa de Home faz o inverso: o capital sai, a demanda por dólares cai e o dólar se deprecia.</p>
      <p>Os bancos centrais podem influenciar a taxa de juros interna no curto prazo e, com isso, a entrada líquida de capital. Quando o Fed eleva sua taxa básica, as taxas de juros dos EUA sobem em relação às de outros países e o dólar tende a se apreciar.</p>`,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "O capital entra",
  },
  {
    kicker: '6.6', title: "Fundos emprestáveis em uma economia aberta", sub: "uma entrada aumenta a oferta de fundos",
    body: `
      <p class="lede">Uma entrada de capital é poupança estrangeira emprestada em Home: ela aumenta a oferta de fundos emprestáveis ali. Uma saída a diminui.</p>
      <p>No gráfico de fundos emprestáveis (taxa de juros real contra a quantidade de fundos emprestáveis), o governo de Home toma emprestado ${b(M.LF.borrow)} a mais: a demanda por fundos emprestáveis se desloca para a direita, e a taxa de juros real sobe de ${M.R0.r}% para ${M.R1.r}%.</p>
      <p>A taxa mais alta atrai ${b(M.LF.inflow)} de poupança estrangeira: a oferta de fundos emprestáveis se desloca para a direita, em azul. A taxa se estabiliza em ${M.R2.r}%, menor do que seria em uma economia fechada, e a quantidade de fundos emprestados sobe de ${b(M.R0.q)} para ${b(M.R2.q)}.</p>
      <p>O capital veio do exterior, então a oferta de fundos emprestáveis da Europa cai e sua taxa de juros real sobe um pouco. Os fluxos continuam até que a diferença que os iniciou diminua.</p>
      <p>Uma questão pode pedir que você mostre qualquer um destes: o mercado de fundos emprestáveis (a taxa), o mercado de câmbio (a moeda) ou ambos. Nomeie o fator de deslocamento em cada um: aqui, o endividamento do governo desloca a demanda por fundos emprestáveis; a entrada desloca a oferta de fundos emprestáveis e a demanda por dólares.</p>`,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "Poupança estrangeira emprestada no país",
  },
  {
    kicker: '6.6', title: "A cadeia completa", sub: "da taxa de juros à demanda agregada",
    body: `
      <p class="lede">Uma mudança, quatro gráficos. As questões do AP muitas vezes pedem que você acompanhe tudo até o fim.</p>
      <ol>
        <li><b>Fundos emprestáveis.</b> O governo de Home gasta ${b(M.SPEND)} a mais e toma emprestado para pagar: a demanda por fundos emprestáveis aumenta, e a taxa de juros real sobe de ${M.R0.r}% (para ${M.R2.r}% quando a poupança estrangeira chega).</li>
        <li><b>O mercado de dólares.</b> O capital financeiro entra; estrangeiros compram dólares para comprar os títulos de Home. A demanda por dólares aumenta, e o dólar se aprecia de ${eu(E0.e)} para ${eu(ED.e)}.</li>
        <li><b>Exportações líquidas.</b> As exportações caem de ${xa(E0.e)} para ${xa(ED.e)} e as importações sobem de ${ma(E0.e)} para ${ma(ED.e)}: as exportações líquidas caem ${b(M.NXC)}.</li>
        <li><b>Demanda agregada.</b> O gasto empurra a AD para a direita em ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)}; a queda das exportações líquidas a puxa de volta em ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}. A AD termina ${b(M.PUSH + M.DROP)} à direita de onde começou.</li>
      </ol>
      <p>Parte da expansão fiscal se perde por causa do dólar mais forte: as exportações líquidas são deslocadas (efeito crowding out), assim como o investimento privado é pela taxa de juros mais alta (que a figura deixa de fora, para mostrar só as exportações líquidas).</p>
      <p>A política monetária expansionista percorre a cadeia no sentido contrário e se reforça: juros mais baixos, saída de capital, dólar mais fraco, exportações líquidas maiores, e a AD se desloca ainda mais para a direita.</p>`,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "Juros, capital, moeda, comércio, produto",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "Os lançamentos da conta corrente, na ordem em que caem: exportações (um crédito), importações (um débito), renda líquida do exterior, transferências unilaterais líquidas. Cada um começa onde o anterior terminou: o total acumulado.", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["renda líquida", sg(V.inc)], ["transferências líquidas", sg(V.tr)]] },
  cfaentries: { text: "Ativos vendidos a estrangeiros trazem dinheiro, um crédito (uma entrada); ativos comprados no exterior mandam dinheiro para fora, um débito (uma saída).", facts: () => [["compras estrangeiras de ativos do país", `+${V.in}`], ["compras de ativos estrangeiros pelo país", sg(V.out)]] },
  cabar: { text: "O saldo da conta corrente: exportações líquidas + renda líquida do exterior + transferências líquidas. Abaixo de zero, um déficit.", facts: () => [["balança comercial", sg(M.NX0)], ["conta corrente", sg(M.CA)]] },
  cfabar: { text: "O saldo da conta capital e financeira: um superávit, uma entrada líquida de capital financeiro, exatamente do tamanho do déficit em conta corrente.", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "O balanço de pagamentos: cada crédito é compensado por um débito, então CA + CFA = 0. O total acumulado volta a zero.", facts: s => { const a = bopA(s); return [["lançamentos em", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CC + CCF", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "O preço de um dólar em euros ao longo de um ano hipotético. Subindo: o dólar se aprecia. Caindo: ele se deprecia.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["euros por dólar", e.toFixed(3)]]; } },
  usd: { text: "O preço de um euro em dólares: o inverso de euros por dólar. Ele sempre se move no sentido oposto.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["dólares por euro", (1 / e).toFixed(3)], ["produto dos dois", '1']]; } },
  tags: { text: `Os jeans de $${M.TAGS.usGood} de Home com preço em euros (× euros por dólar) e o queijo de €${M.TAGS.euGood} da Europa com preço em dólares (÷ euros por dólar).`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["jeans em euros", eu(M.inEuros(M.TAGS.usGood, e))], ["queijo em dólares", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "Demanda por dólares: os europeus que querem os bens, serviços e ativos de Home precisam comprar dólares. Ela é decrescente: um dólar mais barato torna tudo isso mais barato para eles.", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["em e*", `${E0.q}`]] },
  ss: { text: "Oferta de dólares: os residentes de Home vendem dólares por euros para comprar bens, serviços e ativos europeus. Ela é crescente: um dólar mais caro torna as coisas europeias mais baratas para eles.", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["em e*", `${E0.q}`]] },
  gap: { text: "Com uma taxa acima do equilíbrio, mais dólares são oferecidos do que desejados, um excedente, e a taxa cai; abaixo dela, uma escassez, e a taxa sobe.", facts: s => { const e = fxE(s); return [["taxa atual", eu(e)], ["quantidade demandada", M.Qd(e).toFixed(0)], ["quantidade ofertada", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "Onde a demanda e a oferta se cruzam: a taxa de câmbio de equilíbrio e a quantidade de dólares negociada.", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "O mercado de dólares antes da mudança: a demanda D$1 e a oferta S$1 se cruzam em e1.", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "A curva que se desloca, em vermelho. Mais demanda por dólares eleva seu preço: o dólar se aprecia. Mais oferta o reduz: o dólar se deprecia.", facts: s => { const q = shiftNow(s); return [["euros por dólar", q.e.toFixed(3)], ["quantidade de dólares", q.q.toFixed(0)]]; } },
  apprec: { text: "A seta no eixo de preços: quanto o preço do dólar em euros se moveu.", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "O mercado de euros, com preço em dólares por euro: o espelho do mercado de dólares. Europeus que compram dólares oferecem euros; residentes de Home que compram euros os demandam. Seu preço é sempre 1 ÷ (euros por dólar).", facts: s => { const q = shiftNow(s); return [["dólares por euro", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "A taxa de câmbio, oscilando entre um dólar fraco e um forte.", facts: s => [["euros por dólar", M.nxRate(s).toFixed(3)]] },
  trade: { text: "As exportações de Home caem à medida que o dólar fica mais caro; suas importações sobem.", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "Exportações líquidas: exportações menos importações. Elas caem quando o dólar se aprecia e sobem quando ele se deprecia.", facts: s => [["exportações líquidas", sg(nx(M.nxRate(s)))]] },
  adas: { text: "Demanda e oferta agregadas de Home. AD1 é onde a AD estaria com as exportações líquidas iguais a zero.", facts: () => [["produto de pleno emprego", `${M.ADAS.yf}`], ["nível de preços em AD1", `${M.ADAS.p0}`]] },
  adshift: { text: "AD agora: deslocada pela variação das exportações líquidas vezes o multiplicador dos gastos.", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["variação das exportações líquidas", sg(n)], ["deslocamento da AD", sg(M.MULT * n)], ["PIB real", q.y.toFixed(0)], ["nível de preços", q.p.toFixed(1)]]; } },
  lf: { text: "Fundos emprestáveis em Home. O endividamento do governo desloca a demanda para a direita (vermelho); a entrada de capital desloca a oferta para a direita (azul).", facts: s => { const v = chain(s); return [["taxa de juros real", `${v.r.toFixed(2)}%`], ["fundos emprestados", v.q.toFixed(0)]]; } },
  inflow: { text: "Poupança estrangeira atraída pela taxa de juros real mais alta de Home: uma entrada de capital financeiro, um crédito na CFA de Home.", facts: () => [['inflow', b(M.LF.inflow)], ["Taxa do país", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "Estrangeiros que compram os títulos de Home precisam comprar dólares: a demanda por dólares sobe e o dólar se aprecia.", facts: s => [["euros por dólar", chain(s).e.toFixed(3)]] },
  nxc: { text: "O dólar mais caro: as exportações caem, as importações sobem, as exportações líquidas caem.", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["exportações líquidas", sg(v.nx)]]; } },
  adc: { text: "A AD é empurrada para a direita pelo gasto e puxada parte do caminho de volta pela queda das exportações líquidas.", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["deslocamento da AD", sg(v.shift)], ["PIB real", q.y.toFixed(0)], ["nível de preços", q.p.toFixed(1)]]; } },
};

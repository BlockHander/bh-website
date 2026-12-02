// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 0) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const p2 = v => v.toFixed(2) + '%';
const C = M.CHAIN, T = M.TACCT, Bd = M.BOND, R = M.REAL, S = M.MSTOCK, MM = M.MM, RS = M.RS, LF = M.LF;
const bn = v => `US$${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} bilhões`;
const P8 = M.bondPrice(0.08), P2 = M.bondPrice(0.02);
const I_LO = M.md(MM.q0 + MM.sh);
const LFq = q => $(q * 100, Number.isInteger(Math.round(q * 1000) / 10) ? 0 : 1), lfr = r => `${r.toFixed(2)}%`;
const mstockTable = `<table class="data"><tr><th></th><th>US$ bilhões</th></tr>
  <tr><th>papel-moeda</th><td>${S.cur.toFixed(1)}</td></tr><tr><th>depósitos à vista</th><td>${S.dd.toFixed(1)}</td></tr>
  <tr><th>outros depósitos líquidos (incl. poupança)</th><td>${S.old.toFixed(1)}</td></tr><tr><th>M1</th><td>${S.m1.toFixed(1)}</td></tr>
  <tr><th>depósitos a prazo pequenos, fundos monetários de varejo (líquido)</th><td>${S.rest.toFixed(1)}</td></tr><tr><th>M2</th><td>${S.m2.toFixed(1)}</td></tr></table>`;
const tacctTable = `<table class="data"><tr><th>Ativos</th><th></th><th>Passivos</th><th></th></tr>
  <tr><td>reservas exigidas</td><td>+${$(T.req)}</td><td>depósitos à vista</td><td>+${$(T.dep)}</td></tr>
  <tr><td>reservas excedentes</td><td>+${$(T.exc)}</td><td></td><td></td></tr></table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "O setor financeiro", sub: "moeda, bancos e o Fed",
    body: `
      <p class="lede">A moeda não é feita principalmente de moedas e cédulas. São depósitos bancários, e os bancos a criam quando emprestam.</p>
      <p>Suponha que o banco central compre ${$(C.d0)} em títulos e pague com um novo depósito no Banco 1 (um exemplo hipotético, em que todo banco mantém ${pc(C.rr)} de seus depósitos como reservas). O Banco 1 mantém ${$(C.rr * C.d0)} (azul) e empresta ${$((1 - C.rr) * C.d0)} (vermelho). O tomador gasta o valor, o vendedor o deposita no Banco 2, e o Banco 2 faz o mesmo. Cada depósito corresponde a ${pc(1 - C.rr)} do anterior.</p>
      <p>Depois de ${C.n} bancos, os novos depósitos somam ${$(M.SUM_N)}; se o processo continuar para sempre, chegam a ${$(C.d0)} × 1/${C.rr} = ${$(M.MAXD)}, enquanto as reservas mantidas somam os ${$(C.d0)} originais.</p>
      <p>Este capítulo corresponde à Unidade 4 de AP Macroeconomics: os ativos que as pessoas mantêm e as taxas de juros que rendem (4.1–4.2), o que é a moeda e como ela é medida (4.3), como os bancos a expandem (4.4), o mercado monetário e como o Federal Reserve define as taxas de juros (4.5–4.6) e o mercado de fundos emprestáveis, que liga a poupança ao investimento (4.7).</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -16, el: 9, dist: 42 }, lit: 'banks', look: {}, scene: 'chain',
    fig: "Depósitos, emprestados e redepositados",
  },
  {
    kicker: '4.1', title: "Ativos financeiros", sub: "liquidez, retorno e risco",
    body: `
      <p class="lede">Um <b>ativo financeiro</b> é um direito sobre renda ou valor futuro: moeda, um depósito bancário, um título, uma ação.</p>
      <p><b>Liquidez</b> é a facilidade com que um ativo pode ser convertido em moeda para gastar, sem perder valor. A moeda é o ativo mais líquido que existe. Um depósito é quase tão líquido quanto ela. Um título ou uma ação pode ser vendido, mas o preço pode ter mudado quando você vender.</p>
      <p>A <b>taxa de retorno</b> é o que o ativo rende, como porcentagem do seu preço. <b>Risco</b> é o grau de incerteza desse retorno. As pessoas só mantêm ativos mais arriscados se esperam um retorno maior, e abrem mão de retorno para manter ativos líquidos. A figura ordena quatro ativos (uma ordenação, não dados): a liquidez cai conforme o risco e o retorno esperado sobem.</p>
      <p>Um <b>título</b> é um empréstimo: o comprador empresta a uma empresa ou a um governo, que promete pagamentos fixos de juros e o valor de face de volta no vencimento. Uma <b>ação</b> é participação: uma parte dos lucros de uma empresa, sem nenhum pagamento prometido.</p>
      <p>O dinheiro em espécie não rende juros. Por isso, a <b>taxa de juros é o custo de oportunidade de manter moeda</b>: o que você deixa de ganhar ao manter a riqueza em moeda em vez de em um ativo que rende juros. É por isso que as pessoas mantêm menos moeda quando as taxas estão altas (4.5).</p>`,
    cam: { target: [ST.assets, -0.4, 0], az: -10, el: 12, dist: 40 }, lit: 'assetbars', look: {}, scene: 'assets',
    fig: "Quatro ativos, em ordem",
  },
  {
    kicker: '4.1', title: "Preços de títulos e taxas de juros", sub: "uma gangorra",
    body: `
      <p class="lede">Quando as taxas de juros de mercado sobem, os preços dos títulos já existentes caem; quando as taxas caem, os preços dos títulos sobem.</p>
      <p>Considere um título hipotético de um ano, emitido por ${$(Bd.face)} quando a taxa de mercado era ${pc(Bd.coupon / Bd.face)}: em um ano ele paga de volta ${$(Bd.face)} mais ${$(Bd.coupon)} de juros, ${$(Bd.face + Bd.coupon)} no total.</p>
      <p>Agora as taxas de mercado sobem para 8%. Um novo título de ${$(Bd.face)} paga ${$(Bd.face * 0.08)}, então ninguém pagará ${$(Bd.face)} pelo antigo. Seu preço cai até que ele também renda 8%: ${$(Bd.face + Bd.coupon)} ÷ 1.08 = ${$(P8, 2)}. Se as taxas caírem para 2%, o título antigo passa a valer mais: ${$(Bd.face + Bd.coupon)} ÷ 1.02 = ${$(P2, 2)}.</p>
      <p>A figura varia a taxa de mercado de ${pc(Bd.lo)} a ${pc(Bd.hi)}: o preço desliza pela curva e a gangorra se inclina. Os pagamentos prometidos do título nunca mudam; muda apenas o quanto as pessoas pagam por eles.</p>
      <p>A mesma relação funciona no sentido contrário. Quando muitos compradores disputam títulos, os preços dos títulos sobem e a taxa de juros que rendem cai. É assim que as compras de títulos do Fed empurram as taxas de juros para baixo (4.6).</p>`,
    cam: { target: [ST.bond, -0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'bondnow', look: {}, scene: 'bond',
    fig: "Preço do título versus taxa de juros",
  },
  {
    kicker: '4.2', title: "Taxas de juros nominais e reais", sub: "o que a inflação leva de volta",
    body: `
      <p class="lede">A <b>taxa de juros nominal</b> é a taxa declarada em um empréstimo, em dólares. A <b>taxa de juros real</b> é o que ela compra depois da inflação: real = nominal − inflação.</p>
      <p>Um empréstimo hipotético é firmado a ${pc(R.i)}. Credor e devedor esperam ambos uma inflação de ${pc(R.pe)}, então esperam uma taxa real de ${pc(R.i)} − ${pc(R.pe)} = ${pc(M.REAL_EXP)}. Os credores incluem a inflação esperada nas taxas nominais que cobram.</p>
      <p>A figura deixa a inflação efetiva variar. Em ${pc(R.pe)}, a taxa real é a ${pc(M.REAL_EXP)} que ambos esperavam. Em 6% ela é ${pc(M.realRate(R.i, 0.06))}; em 9% é ${pc(M.realRate(R.i, 0.09))}: o credor é pago em dólares que compram menos do que ele emprestou.</p>
      <p>Assim, a <b>inflação inesperada</b> transfere poder de compra dos credores para os devedores quando a taxa nominal é fixa: <b>devedores ganham, credores perdem</b>. Uma inflação menor que a esperada faz o oposto. A inflação totalmente esperada não prejudica nenhum dos dois, porque já estava incluída no preço.</p>
      <p>O mercado monetário (4.5) define uma taxa nominal; o mercado de fundos emprestáveis (4.7) e as decisões de investimento dependem da taxa real.</p>`,
    cam: { target: [ST.real - 0.1, 0.9, 0], az: -10, el: 6, dist: 32 }, lit: 'realrate', look: {}, scene: 'real',
    fig: "Nominal, inflação, real",
  },
  {
    kicker: '4.3', title: "O que é a moeda", sub: "suas funções, e M1 e M2",
    body: `
      <p class="lede"><b>Moeda</b> é qualquer ativo que as pessoas aceitam em geral como pagamento. Ela cumpre três funções: <b>meio de troca</b>, <b>unidade de conta</b> e <b>reserva de valor</b>.</p>
      <p>Como meio de troca, elimina a necessidade da dupla coincidência de desejos do escambo. Como unidade de conta, é a medida em que os preços são expressos. Como reserva de valor, leva poder de compra para o futuro, embora a inflação o corroa.</p>
      <p>A <b>moeda-mercadoria</b> tem valor próprio, como o ouro. A <b>moeda fiduciária</b> tem valor porque o governo a declara de curso legal e as pessoas a aceitam; o dólar americano é moeda fiduciária.</p>
      <p>O Federal Reserve mede a oferta de moeda de duas formas. <b>M1</b> é o papel-moeda em poder do público, os depósitos à vista (contas-correntes) e outros depósitos líquidos. <b>M2</b> é M1 mais depósitos a prazo pequenos (abaixo de US$100,000) e fundos do mercado monetário de varejo: a <b>quase-moeda</b>, menos líquida, mas rapidamente convertida em M1.</p>
      <p>Desde ${M.FED.savingsInM1}, o Fed conta os <b>depósitos de poupança no M1</b>, depois de eliminar o limite de saques mensais que os diferenciava; muitos livros mais antigos os listam apenas no M2. De qualquer modo, eles estão no M2. Cartões de crédito não são moeda: uma compra no cartão é um empréstimo, pago com moeda.</p>
      ${mstockTable}
      <p>Divulgação H.6 do Federal Reserve de ${S.released}, números de ${S.month}, com ajuste sazonal: o M1 era ${pc(M.M1_SHARE)} do M2.</p>`,
    cam: { target: [ST.mstock - 0.3, 0.2, 0], az: -14, el: 8, dist: 38 }, lit: 'm1', look: {}, scene: 'mstock',
    fig: "M1 dentro de M2",
  },
  {
    kicker: '4.4', title: "O balanço de um banco", sub: "a conta T e as reservas fracionárias",
    body: `
      <p class="lede">O <b>balanço em T</b> de um banco lista seus <b>ativos</b> (o que ele possui ou tem a receber) à esquerda e seus <b>passivos</b> (o que ele deve) e o patrimônio líquido à direita.</p>
      <p>Os ativos de um banco são suas <b>reservas</b> (dinheiro em seu cofre e seus depósitos no Fed), seus empréstimos e os títulos que ele mantém. Seu principal passivo são os depósitos dos clientes: dinheiro que ele deve a eles à vista.</p>
      <p>Os bancos mantêm apenas uma fração dos depósitos como reservas: <b>sistema de reservas fracionárias</b>. <b>Reservas obrigatórias</b> = taxa de reservas × depósitos. As reservas acima disso são <b>reservas excedentes</b>, e um único banco pode emprestar suas reservas excedentes.</p>
      <p>Um cliente deposita ${$(T.dep)} em dinheiro, com uma taxa de reservas hipotética de ${pc(T.rr)}:</p>
      ${tacctTable}
      <p>O banco empresta os ${$(T.exc)} de reservas excedentes. O depósito em si não alterou a oferta de moeda: ${$(T.dep)} em papel-moeda se tornaram ${$(T.dep)} em depósitos, ambos no M1. O empréstimo de ${$(T.exc)} é moeda nova.</p>
      <p>Nos Estados Unidos, o Fed reduziu as taxas de reservas obrigatórias para <b>0% a partir de ${M.FED.rrSince}</b>, então nenhum banco tem hoje reservas obrigatórias. O exame AP ainda pergunta sobre reservas obrigatórias, com taxas hipotéticas como esta, porque a lógica do multiplicador (próxima página) depende delas.</p>`,
    cam: { target: [ST.tacct - 0.4, 0, 0], az: -10, el: 8, dist: 40 }, lit: 'resv', look: {}, scene: 'tacct',
    fig: "Um depósito de US$ 1,000 na conta T",
  },
  {
    kicker: '4.4', title: "Como os bancos expandem a oferta de moeda", sub: "o multiplicador monetário",
    body: `
      <p class="lede">O empréstimo de um banco vira o depósito de outro, então o sistema bancário pode transformar novas reservas em um múltiplo delas em depósitos.</p>
      <p>O Fed compra ${$(C.d0)} em títulos de um operador, que deposita o pagamento no Banco 1. Esse depósito de ${$(C.d0)} é moeda nova. Com uma taxa de reservas de ${pc(C.rr)}, o Banco 1 mantém ${$(C.rr * C.d0)} e empresta ${$((1 - C.rr) * C.d0)}, que se tornam o depósito do Banco 2, e assim por diante: ${$(C.d0)} + ${$(M.dep(1))} + ${$(M.dep(2))} + …</p>
      <p>A soma é ${$(C.d0)} × 1/${C.rr}. O <b>multiplicador monetário</b> é 1 ÷ taxa de reservas = ${M.MULT}. Na figura, as barras diminuem ${pc(1 - C.rr)} a cada vez; o total sobe em direção a ${$(M.MAXD)}, enquanto todas as reservas mantidas somam os ${$(C.d0)} que o Fed injetou.</p>
      <p><b>Variação máxima dos depósitos</b> = reservas excedentes × multiplicador monetário. Observe onde ficam os primeiros dólares:</p>
      <p>O Fed compra títulos do público: os depósitos sobem ${$(C.d0)} de imediato, mais ${$((1 - C.rr) * C.d0)} × ${M.MULT} = ${$((1 - C.rr) * C.d0 * M.MULT)}: até ${$(M.MAXD)}. O Fed compra títulos de um banco: suas reservas sobem ${$(C.d0)}, todas excedentes: até ${$(C.d0 * M.MULT)}. Alguém deposita ${$(C.d0)} em dinheiro: a oferta de moeda não muda no início, e os empréstimos podem somar até ${$((1 - C.rr) * C.d0 * M.MULT)}.</p>
      <p>Isso é um máximo. Quando os bancos mantêm reservas excedentes ou os tomadores ficam com parte do dinheiro em espécie, menos é redepositado e o multiplicador efetivo é menor. Sem reserva obrigatória desde 2020, o multiplicador simples não descreve os Estados Unidos de hoje; ele continua sendo o modelo do exame.</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -4, el: 4, dist: 42 }, lit: 'totals', look: {}, scene: 'chain',
    fig: "O multiplicador monetário",
  },
  {
    kicker: '4.5', title: "O mercado monetário", sub: "a taxa de juros nominal",
    body: `
      <p class="lede">No <b>mercado monetário</b>, a demanda por moeda e a oferta de moeda determinam a <b>taxa de juros nominal</b>.</p>
      <p>A <b>demanda por moeda</b> (<i>MD</i>) é decrescente. As pessoas mantêm moeda para <b>transações</b> e como <b>ativo</b>. A taxa de juros é o custo de oportunidade de manter moeda: com juros mais altos, as pessoas mantêm menos moeda e mais títulos.</p>
      <p>A <b>oferta de moeda</b> (<i>MS</i>) é vertical: o banco central a define, seja qual for a taxa de juros.</p>
      <p>O ponto em que se cruzam é a taxa de equilíbrio, aqui ${p2(M.MM_I0)} (números hipotéticos). Abaixo dela, as pessoas querem mais moeda do que existe; vendem títulos, os preços dos títulos caem e a taxa volta a subir. Acima dela, compram títulos e a taxa cai.</p>
      <p>A figura desloca <i>MS</i> para a direita, como quando o Fed compra títulos: a taxa cai para ${p2(I_LO)}. Desloque-a para a esquerda (o Fed vende títulos) e a taxa sobe.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'ms', look: { md: 0 }, scene: 'mm',
    fig: "O mercado monetário",
  },
  {
    kicker: '4.5', title: "Quando a demanda por moeda se desloca", sub: "preços, produto e a taxa",
    body: `
      <p class="lede">A demanda por moeda se desloca quando as pessoas precisam de mais ou menos moeda para a mesma taxa de juros.</p>
      <p>A demanda por moeda para transações depende do <b>PIB nominal</b>. Um <b>nível de preços</b> mais alto ou um <b>PIB real</b> mais alto significa mais gastos a pagar, então <i>MD</i> se desloca para a direita; com a oferta de moeda fixa, a taxa de juros nominal sobe (aqui para ${p2(M.MM_IHI)}). Uma queda em qualquer um deles desloca <i>MD</i> para a esquerda e a taxa cai.</p>
      <p>Mudanças na forma de pagar também importam: quando é mais fácil manter riqueza em outros ativos e trocar rapidamente (transferências online, cartões), as pessoas mantêm menos moeda e <i>MD</i> se desloca para a esquerda.</p>
      <p>Uma mudança na própria taxa de juros é um movimento ao longo de <i>MD</i>, não um deslocamento.</p>
      <p>Leia o gráfico perguntando o que se moveu: <i>MS</i> para a direita ou <i>MD</i> para a esquerda reduz a taxa; <i>MS</i> para a esquerda ou <i>MD</i> para a direita a eleva.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'md', look: { md: 1 }, scene: 'mm',
    fig: "Deslocamentos da demanda por moeda",
  },
  {
    kicker: '4.6', title: "Política monetária", sub: "do mercado monetário à demanda agregada",
    body: `
      <p class="lede">A <b>política monetária</b> é o uso, pelo banco central, das taxas de juros e da oferta de moeda para estabilizar preços e produto. Nos EUA, ela é definida pelo Federal Open Market Committee do Federal Reserve.</p>
      <p>A taxa de política do Fed é a <b>taxa dos fundos federais</b> (federal funds rate), a taxa que os bancos cobram uns dos outros em empréstimos de reservas de um dia para o outro; o Comitê define uma faixa-alvo para ela.</p>
      <p>Em uma recessão, a política <b>expansionista</b>: o Fed compra títulos, a oferta de moeda aumenta e a taxa nominal cai (aqui ${p2(M.MM_I0)} → ${p2(I_LO)}). Empréstimos mais baratos elevam o investimento (aqui ${M.inv(M.MM_I0).toFixed(1)} → ${M.inv(I_LO).toFixed(1)}, em US$ bilhões) e o consumo sensível aos juros. <b>A AD se desloca para a direita</b>: o PIB real aumenta em direção ao pleno emprego, e o nível de preços sobe.</p>
      <p>Contra a inflação, a política <b>contracionista</b> percorre a cadeia ao contrário: vender títulos, juros sobem, investimento cai, AD para a esquerda.</p>
      <p>Na prova, escreva a cadeia inteira: instrumento → oferta de moeda (ou a taxa) → taxa de juros → investimento → AD → PIB real e nível de preços.</p>`,
    cam: { target: [ST.policy + 0.2, -0.2, 0], az: -4, el: 4, dist: 42 }, lit: 'pinv', look: {}, scene: 'policy',
    fig: "Taxas, investimento, demanda agregada",
  },
  {
    kicker: '4.6', title: "Política com reservas limitadas", sub: "três instrumentos",
    body: `
      <p class="lede">Quando as reservas são escassas, o Fed move a taxa dos fundos federais alterando a quantidade de reservas.</p>
      <p>No <b>mercado de reservas</b>, a demanda dos bancos por reservas é decrescente. Com reservas limitadas, o Fed mantém a oferta na parte inclinada, de modo que pequenas mudanças na oferta movem a taxa. A figura move a oferta para a direita (a taxa cai para ${p2(M.RS_LIM[1])}) e para a esquerda (ela sobe para ${p2(M.RS_LIM[2])}), com números hipotéticos.</p>
      <p>Três instrumentos alteram a oferta de moeda dessa forma.</p>
      <p><b>Operações de mercado aberto</b>: o Fed compra títulos do governo para adicionar reservas (expansionista) ou os vende para drenar reservas (contracionista). Era o instrumento que o Fed mais usava.</p>
      <p><b>A taxa de redesconto</b>: a taxa que o Fed cobra dos bancos por empréstimos de reservas (hoje, sua taxa de crédito primário). Reduzi-la torna as reservas mais baratas de tomar emprestadas: expansionista.</p>
      <p><b>O compulsório</b>: reduzi-lo transforma reservas obrigatórias em reservas excedentes e eleva o multiplicador monetário: expansionista. Aumentá-lo é contracionista. (Nos EUA, ele é de 0% desde ${M.FED.rrSince}.)</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'rsupply', look: { ample: 0 }, scene: 'reserves',
    fig: "O mercado de reservas: escassas",
  },
  {
    kicker: '4.6', title: "Política com reservas abundantes", sub: "taxas administradas",
    body: `
      <p class="lede">Desde a crise financeira de 2008, o Fed fornece reservas em abundância e conduz a taxa pelo que paga, não pela quantidade de reservas.</p>
      <p>O Fed paga <b>juros sobre os saldos de reservas</b> (IORB). Nenhum banco emprestará reservas de um dia para o outro por menos do que o Fed paga para mantê-las, então a demanda por reservas fica horizontal na taxa IORB. Em 2019, o Comitê disse que continuaria a conduzir a política com uma oferta <b>ampla</b> de reservas.</p>
      <p>Com reservas amplas, a oferta fica bem distante, na parte horizontal. A figura a move para a direita e de volta: a taxa dos fundos federais não muda. As operações de mercado aberto deixam de definir a taxa no dia a dia.</p>
      <p>Em vez disso, o Fed usa <b>taxas administradas</b>. Ele move a taxa IORB, a parte horizontal se move e a taxa dos fundos federais a acompanha (aqui, com taxas hipotéticas, ${p2(RS.iorb)} → ${p2(RS.iorb - RS.cut)}). A facilidade de <b>acordo de recompra reversa de um dia</b> (ON RRP), aberta a credores como fundos do mercado monetário que não podem receber IORB, define um piso para as taxas. A taxa de redesconto (crédito primário), o que o Fed cobra dos bancos para emprestar, está fixada no topo da faixa-alvo desde março de 2020: se as taxas de mercado subissem acima dela, os bancos poderiam tomar emprestado do Fed, então ela ajuda a impedir que as taxas subam além da faixa.</p>
      <p>A taxa IORB única entrou em vigor em ${M.FED.iorbSince}, substituindo as taxas separadas sobre reservas obrigatórias e excedentes. A cadeia da política, da taxa até a AD (4.6), é a mesma nos dois casos.</p>`,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'admin', look: { ample: 1 }, scene: 'reserves',
    fig: "O mercado de reservas: abundantes",
  },
  {
    kicker: '4.7', title: "O mercado de fundos emprestáveis", sub: "poupança, empréstimos e a taxa de juros real",
    body: `
      <p class="lede">No <b>mercado de fundos emprestáveis</b>, os poupadores oferecem fundos e os tomadores demandam, e a <b>taxa de juros real</b> iguala os dois lados.</p>
      <p>A <b>oferta</b> é a poupança: de famílias, de empresas, de governos com superávit e de estrangeiros que emprestam aqui. Ela é crescente: uma taxa real mais alta atrai mais poupança. A <b>demanda</b> são os empréstimos: de empresas para investimento e de governos para cobrir déficits. Ela é decrescente: menos projetos compensam com juros mais altos.</p>
      <p>Um governo que tem déficit toma mais emprestado: a <b>demanda aumenta</b>. Na figura (números hipotéticos, US$ bilhões), a taxa real sobe de ${lfr(M.LF0.r)} para ${lfr(M.LF1.r)}, e os empréstimos sobem de ${LFq(M.LF0.q)} para ${LFq(M.LF1.q)}. Os empréstimos privados com a taxa mais alta caem de ${LFq(M.LF0.q)} para ${LFq(M.LF_PRIV)}: ${LFq(M.LF0.q - M.LF_PRIV)} de investimento é <b>expulso</b> (efeito crowding out). Menos investimento agora significa menos capital e crescimento mais lento depois.</p>
      <p>Alguns livros desenham o déficit como menos poupança pública, uma queda na oferta; a taxa real sobe de qualquer forma. Mais poupança privada ou uma entrada de capital desloca a oferta para a direita e reduz a taxa; um crédito fiscal ao investimento ou otimismo quanto aos lucros desloca a demanda para a direita e a eleva.</p>
      <p>O mercado monetário define a taxa nominal no curto prazo; os fundos emprestáveis definem a taxa real à qual poupança e investimento respondem.</p>`,
    cam: { target: [ST.lf - 0.3, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'lfd', look: {}, scene: 'lf',
    fig: "Fundos emprestáveis e um déficit",
  },
];

const chainN = s => M.chainN(M.U(s, 'chain'));
export const PLATES = {
  banks: { text: `Cada banco mantém ${pc(C.rr)} do seu novo depósito como reservas (azul) e empresta o restante (vermelho), que é gasto e depositado no banco seguinte. Cada barra equivale a ${pc(1 - C.rr)} da anterior.`, facts: s => [["bancos até agora", `${Math.min(C.n, Math.floor(chainN(s)))} of ${C.n}`], ["primeiro depósito", $(C.d0)], ["razão de reservas", pc(C.rr)]] },
  loan: { text: "O empréstimo sai de um banco como gasto e chega ao seguinte como depósito. A moeda é criada quando é emprestada, não quando é impressa.", facts: () => [["empréstimo do Banco 1", $(M.dep(1))], ["empréstimo do Banco 2", $(M.dep(2))]] },
  totals: { text: `Todos os novos depósitos até agora (vermelho), rumo a ${$(C.d0)} × 1/${C.rr}, e todas as reservas mantidas (azul), rumo aos ${$(C.d0)} depositados inicialmente.`, facts: s => [["depósitos até agora", $(M.depSoFar(chainN(s)))], ["reservas até agora", $(C.rr * M.depSoFar(chainN(s)))], ["multiplicador monetário", `1/${C.rr} = ${M.MULT}`], ['limit', $(M.MAXD)]] },
  shelf: { text: "Quatro ativos financeiros, do mais líquido ao menos líquido. Uma classificação para mostrar o trade-off, não dados medidos.", facts: () => M.ASSETS.map((a, i) => [`${i + 1}`, a.name]) },
  assetbars: { text: "Azul: liquidez, a facilidade com que o ativo se torna moeda utilizável sem perda. Vermelho: risco e retorno esperado. Para ganhar mais, as pessoas aceitam menos liquidez e mais risco.", facts: () => [["mais líquido", M.ASSETS[0].name], ["maior retorno esperado", M.ASSETS[3].name]] },
  pick: { text: "O ativo que a figura está mostrando.", facts: s => { const k = M.assetsAt(M.U(s, 'assets')).k; return [['asset', k >= 0 ? M.ASSETS[k].name : '—']]; } },
  pricecurve: { text: `Quanto vale hoje um título que paga ${$(Bd.face + Bd.coupon)} em um ano, a cada taxa de mercado: ${$(Bd.face + Bd.coupon)} ÷ (1 + taxa). O valor cai quando a taxa sobe.`, facts: () => [["a 2%", $(P2, 2)], ["a 5%", $(Bd.face)], ["a 8%", $(P8, 2)]] },
  bondnow: { text: "O preço do título antigo à taxa de mercado de hoje. Seu preço se ajusta até render a taxa de mercado, como qualquer título novo.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [["taxa de mercado", pc(i, 1)], ['price', $(M.bondPrice(i), 2)], ["seu rendimento", pc(M.bondYield(M.bondPrice(i)), 1)]]; } },
  seesaw: { text: "Taxas de juros e preços dos títulos numa gangorra: quando um sobe, o outro desce.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)]]; } },
  nominal: { text: "A taxa nominal escrita no contrato do empréstimo: fixa em dólares, seja qual for a inflação.", facts: () => [["taxa nominal", pc(R.i)]] },
  inflation: { text: "A inflação real, variável; a linha marca a inflação que ambos os lados esperavam quando combinaram o empréstimo.", facts: s => [['actual', pc(M.realPi(M.U(s, 'real')), 1)], ['expected', pc(R.pe)]] },
  realrate: { text: "A taxa real: nominal menos a inflação real. Abaixo da linha esperada, o credor perde e o devedor ganha; acima dela, o inverso.", facts: s => { const pi = M.realPi(M.U(s, 'real')); return [["taxa real", pc(M.realRate(R.i, pi), 1)], ["taxa real esperada", pc(M.REAL_EXP)]]; } },
  mbase: { text: `O estoque de moeda dos EUA, segundo a divulgação H.6 do Federal Reserve de ${S.released}: ${S.month}, com ajuste sazonal.`, facts: () => [['M1', bn(S.m1)], ['M2', bn(S.m2)]] },
  m1: { text: `M1: moeda em poder do público, depósitos à vista e outros depósitos líquidos, que desde ${M.FED.savingsInM1} incluem depósitos de poupança.`, facts: () => [['currency', bn(S.cur)], ["depósitos à vista", bn(S.dd)], ["outros depósitos líquidos", bn(S.old)], ['M1', bn(S.m1)]] },
  m2: { text: "M2: todo o M1 (vermelho), mais depósitos a prazo de pequeno valor e fundos do mercado monetário de varejo, excluindo contas de aposentadoria (azul): quase-moeda.", facts: () => [['M1', bn(S.m1)], ["acrescentado no M2", bn(S.rest)], ['M2', bn(S.m2)], ["parcela do M1", pc(M.M1_SHARE, 1)]] },
  tframe: { text: "Um balancete em T: ativos à esquerda, passivos e patrimônio líquido à direita. Aqui, apenas as mudanças causadas por um depósito.", facts: () => [['deposit', $(T.dep)], ["razão de reservas", pc(T.rr)]] },
  liab: { text: "O depósito do cliente é um passivo: o banco deve devolvê-lo à vista.", facts: () => [["depósitos à vista", `+${$(T.dep)}`]] },
  resv: { text: "O dinheiro em espécie vira reservas. A parte obrigatória fica; o excedente pode ser emprestado e, quando é, vira um empréstimo, um ativo do banco.", facts: s => { const a = M.tacctAt(M.U(s, 'tacct')); return [['required', $(T.req)], ['excess', a.lend > 0.5 ? "US$ 0 (emprestado)" : $(T.exc)], ['loans', a.lend > 0.5 ? $(T.exc) : '$0']]; } },
  mmghost: { text: "As curvas antes do deslocamento.", facts: () => [["taxa antes", p2(M.MM_I0)]] },
  ms: { text: "Oferta de moeda: vertical, porque o banco central define a quantidade seja qual for a taxa de juros. Ela se desloca para a direita quando o Fed compra títulos.", facts: () => [["taxa após MS para a direita", p2(I_LO)]] },
  md: { text: "Demanda por moeda: demanda para transações mais demanda como ativo. Tem inclinação negativa porque a taxa de juros é o custo de oportunidade de reter moeda; desloca-se com o nível de preços e o PIB real.", facts: () => [["taxa após MD para a direita", p2(M.MM_IHI)]] },
  mmeq: { text: "Equilíbrio: a taxa de juros nominal em que as pessoas querem reter exatamente a moeda que existe.", facts: s => { const sh = MM.sh * M.mmShift(M.U(s, 'mm')); return [["MS ou MD deslocada em", sh.toFixed(2)]]; } },
  pmm: { text: "O Fed compra títulos: a oferta de moeda se desloca para a direita e a taxa de juros nominal cai.", facts: s => { const q = MM.q0 + MM.sh * M.policyAt(M.U(s, 'policy')).ms; return [["taxa de juros", p2(M.md(q))]]; } },
  pinv: { text: "Demanda por investimento: com uma taxa de juros menor, mais projetos valem o empréstimo. Um movimento ao longo da curva, a partir da taxa definida no mercado monetário.", facts: () => [['at ' + p2(M.MM_I0), `US$${M.inv(M.MM_I0).toFixed(1)} bilhões`], ['at ' + p2(I_LO), `US$${M.inv(I_LO).toFixed(1)} bilhões`]] },
  pad: { text: "Mais investimento (e consumo sensível aos juros) desloca a AD para a direita: o PIB real sobe em direção ao pleno emprego, e o nível de preços sobe.", facts: s => { const y = M.eqY(M.AS.s0 * (1 - M.policyAt(M.U(s, 'policy')).ad)); return [["PIB real", `${y.toFixed(1)} (pleno emprego ${M.AS.yf})`], ["nível de preços", M.srasP(y).toFixed(1)]]; } },
  rdemand: { text: "Demanda dos bancos por reservas: inclinada onde as reservas são escassas, horizontal na taxa IORB onde são amplas.", facts: () => [["taxa IORB", p2(RS.iorb)], ["após um corte", p2(RS.iorb - RS.cut)]] },
  rsupply: { text: "A oferta de reservas: definida pelo Fed, principalmente por compras e vendas de títulos. Vertical.", facts: () => [["escassas: taxa antes", p2(M.RS_LIM[0])]] },
  admin: { text: "Com reservas amplas, o Fed define a taxa por meio de suas taxas administradas: os juros sobre saldos de reservas (IORB) e a taxa do overnight reverse repo (ON RRP) como piso, dentro da faixa-alvo (sombreada).", facts: () => [["faixa-alvo", `${p2(RS.rrp)}–${p2(RS.top)}`], ['IORB', p2(RS.iorb)], ["ON RRP", p2(RS.rrp)], ["após um corte", `−${RS.cut.toFixed(2)} cada`]] },
  ffr: { text: "A taxa de fundos federais: onde a oferta de reservas encontra a demanda.", facts: () => [["reservas escassas", `${p2(M.RS_LIM[2])} to ${p2(M.RS_LIM[1])}`], ["reservas abundantes", `${p2(RS.iorb)}, ou ${p2(RS.iorb - RS.cut)} após o corte`]] },
  lfs: { text: "Oferta de fundos emprestáveis: poupança. Aumenta com a taxa de juros real.", facts: () => [["equilíbrio antes", `${lfr(M.LF0.r)}, ${LFq(M.LF0.q)} bi`]] },
  lfd: { text: "Demanda por fundos emprestáveis: empréstimos para investimento e de um governo com déficit. Um déficit a desloca para a direita.", facts: () => [["endividamento do déficit", `${LFq(LF.def)} bn`], ["equilíbrio depois", `${lfr(M.LF1.r)}, ${LFq(M.LF1.q)} bi`]] },
  lfeq: { text: "Equilíbrio: a taxa de juros real em que a poupança é igual ao empréstimo.", facts: s => { const e = M.lfEq(LF.def * M.lfShift(M.U(s, 'lf'))); return [["taxa real", lfr(e.r)], ['quantity', `${LFq(e.q)} bn`]]; } },
  crowd: { text: "Efeito deslocamento (crowding out): o investimento privado abandonado porque o endividamento do governo elevou a taxa de juros real.", facts: () => [["endividamento privado antes", `${LFq(M.LF0.q)} bn`], ['after', `${LFq(M.LF_PRIV)} bn`], ["efeito deslocamento (crowding out)", `${LFq(M.LF0.q - M.LF_PRIV)} bn`]] },
};

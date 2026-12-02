// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js, where the hypothetical company's books are built and checked.
import * as M from './model.js';
import { ST } from './world.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const $2 = v => '$' + v.toFixed(2);
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, { dx = 0, dy = 0.4, az = -4, el = 4, dist = 31 } = {}) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const { Y1, Y2, Y3, BS1, BS2, CF2, HH } = M;
const N = M.NAME;
const L = (a, k) => a.find(r => r[0] === k)?.[1];

const startTable = tbl(["custo inicial", 'kind', 'amount'], M.STARTUP.map(s => [s.what, s.kind === 'one' ? 'one-time' : "despesa inicial", $(s.v)]).concat([["<b>total</b>", '', `<b>${$(M.STARTUP_TOTAL)}</b>`]]));
const costTable = tbl(['', 'fixed', 'variable'], [
  ["<b>direto</b> (custo das mercadorias vendidas)", `aluguel da oficina ${$(M.RENT)} por mês`, `${M.VAR.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.VC)} por caneca`],
  ["<b>indireto</b> (despesas operacionais)", `${M.OPEX_M.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.OPEX)} por mês`, "poucos: frete e taxas de cartão, no máximo"],
]);
const isRow = (n, k, b) => [b ? `<b>${n}</b>` : n, ...[Y1, Y2].map(y => (b ? `<b>${$(y[k])}</b>` : $(y[k])))];
const isTable = tbl(['', "Ano 1", "Ano 2"], [
  isRow("Receita", 'rev', 1), isRow("Custo das mercadorias vendidas", 'cogs'), isRow("Lucro bruto", 'gp', 1),
  ...Y2.opex.map(([n], i) => [`&nbsp;&nbsp;${n}`, $(Y1.opex[i][1]), $(Y2.opex[i][1])]), ["&nbsp;&nbsp;taxas iniciais (não recorrentes)", $(Y1.fees), $(Y2.fees)],
  isRow("Despesas operacionais", 'opexT'), isRow("Lucro operacional", 'op', 1), isRow("Despesa de juros", 'interest'), isRow("Lucro antes dos impostos", 'pretax', 1),
  isRow(`Impostos (${pc(M.TAX, 0)})`, 'tax'), isRow("Lucro líquido", 'net', 1)]);
const mTable = tbl(['', "Ano 1", "Ano 2", 'change'], [["margem de lucro bruto", 'gpm'], ["margem de lucro operacional", 'opm'], ["margem de lucro líquido", 'npm']].map(([n, k]) => [n, pc(Y1[k]), pc(Y2[k]), `${((Y2[k] - Y1[k]) * 100).toFixed(1)} points`]));
const projTable = tbl(['', "Ano 2 real", "Ano 3 projetado", 'basis'], [
  ["canecas vendidas", Y2.mugs.toLocaleString('en-US'), Y3.mugs.toLocaleString('en-US'), "pesquisa de mercado: duas novas lojas de atacado"],
  ['price', $(M.PRICE), $(M.PRICE3), "estratégia de preços"], ['revenue', $(Y2.rev), $(Y3.rev), ''],
  ["custo das mercadorias vendidas", $(Y2.cogs), $(Y3.cogs), `cotações de fornecedores: ${$(Y3.vc)} por caneca; aluguel inalterado`],
  ["despesas operacionais", $(Y2.opexT), $(Y3.opexT), "salários, marketing e P&D planejados"],
  ['interest', $(Y2.interest), $(Y3.interest), "um saldo de empréstimo menor"], ["lucro líquido", $(Y2.net), $(Y3.net), `impostos de ${pc(M.TAX, 0)}`]]);
const budgetTable = tbl(["orçamento mensal", 'amount'], [["<b>pagamento líquido esperado</b>", `<b>${$(M.NETPAY)}</b>`], ...M.BUDGET.map(([n, v]) => [n, $(v)])]);
const bsRows = (h, k) => [`<b>${h}</b>`, `<b>${$(BS1[k])}</b>`, `<b>${$(BS2[k])}</b>`];
const line = (a, b) => a.map(([n, v], i) => [`&nbsp;&nbsp;${n}`, $(v), $(b[i][1])]);
const bsTable = tbl(['', "fim do Ano 1", "fim do Ano 2"], [
  bsRows("Ativos circulantes", 'CA'), ...line(BS1.ca, BS2.ca), bsRows("Ativos de longo prazo", 'LA'), ...line(BS1.la, BS2.la), bsRows("Ativos intangíveis", 'IA'), ...line(BS1.ia, BS2.ia),
  bsRows("Total de ativos", 'A'),
  bsRows("Passivos circulantes", 'CL'), ...line(BS1.cl, BS2.cl), bsRows("Passivos de longo prazo", 'LL'), ...line(BS1.ll, BS2.ll), bsRows("Total de passivos", 'L'),
  bsRows("Patrimônio líquido", 'EQ'), ...line(BS1.eq, BS2.eq), ["<b>Passivos + patrimônio líquido</b>", `<b>${$(BS1.L + BS1.EQ)}</b>`, `<b>${$(BS2.L + BS2.EQ)}</b>`]]);
const nwTable = tbl(['assets', '', 'liabilities', ''], Array.from({ length: Math.max(M.HH_A.length, M.HH_L.length) }, (_, i) => [M.HH_A[i]?.[0] ?? '', M.HH_A[i] ? $(M.HH_A[i][1]) : '', M.HH_L[i]?.[0] ?? '', M.HH_L[i] ? $(M.HH_L[i][1]) : ''])
  .concat([["<b>total</b>", `<b>${$(HH.A)}</b>`, "<b>total</b>", `<b>${$(HH.L)}</b>`]]));
const cfTable = tbl(["Ano 2", "entrada (+) ou saída (−) de caixa"], [["<b>caixa no início do ano</b>", `<b>${$(M.CASH1)}</b>`], ...M.CFS.map(([n, v]) => [n, (v > 0 ? '+' : '') + $(v)]),
  ["<b>fluxo de caixa líquido</b>", `<b>${$(CF2.net)}</b>`], ["<b>caixa no fim do ano</b>", `<b>${$(M.CASH2)}</b>`]]);
const bridgeTable = tbl(["do lucro líquido à variação do caixa", "Ano 2"], M.BRIDGE.map(([n, v], i) => [n, (v > 0 && i ? '+' : '') + $(v)]).concat([["<b>variação do caixa</b>", `<b>${$(CF2.net)}</b>`]]));
const S = M.SHARE, Bd = M.BOND;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Finanças e contabilidade empresarial", sub: "custos, capital e as três demonstrações",
    body: `
      <p class="lede">Toda empresa funciona com números que registra. Três demonstrações financeiras dizem se ela está ganhando dinheiro, quanto vale e se consegue pagar suas contas.</p>
      <p>Este capítulo acompanha uma empresa hipotética desde o primeiro dólar: a <b>${N}</b>, um estúdio de duas pessoas que faz canecas artesanais e as vende por ${$(M.PRICE)} cada. Somamos o que custou abrir, como a fundadora pagou por isso e o que seus dois primeiros anos renderam, possuíram, deveram e gastaram.</p>
      <p>A figura mostra suas três demonstrações do Ano 2, avançando uma por vez:</p>
      <ul>
        <li>a <b>demonstração de resultados</b>, a receita menos os custos em um período: a ${N} teve lucro líquido de ${$(Y2.net)};</li>
        <li>o <b>balanço patrimonial</b>, um retrato do que ela possui em relação ao que deve: ativos de ${$(BS2.A)}, iguais a passivos de ${$(BS2.L)} mais patrimônio líquido de ${$(BS2.EQ)};</li>
        <li>a <b>demonstração de fluxo de caixa</b>, o dinheiro que entra e sai no período: seu caixa caiu ${$(-CF2.net)} no ano em que teve esse lucro.</li>
      </ul>
      <p>Essa última linha é o alerta do capítulo: lucro e caixa não são a mesma coisa. Pelo caminho vêm os custos de abrir e manter uma empresa, o ponto de equilíbrio, de onde vem o capital financeiro e o que ganham credores e investidores, margens de lucro, orçamentos e patrimônio líquido das famílias, e por que contabilidade honesta importa.</p>
      <p>Esta é a Unidade 3, Parte 2, de AP Business with Personal Finance. A Unidade 3 inteira vale 25–35% da seção de múltipla escolha, e a questão dissertativa Business Decision da prova pede que você aplique critérios financeiros extraídos dessas demonstrações.</p>`,
    cam: cam('cover', { dy: 0.2, dist: 64, el: 6 }), lit: 'is', look: {}, scene: 'cover',
    fig: "Três demonstrações, uma empresa",
  },
  {
    kicker: '3.3', title: "Por que as empresas controlam o dinheiro", sub: "transações e a equação contábil",
    body: `
      <p class="lede">As empresas compram recursos, recebem pagamentos de clientes, distribuem lucros aos proprietários, poupam e tomam empréstimos. Cada uma dessas <b>transações financeiras</b> muda o que a empresa possui, o que ela deve ou quanto vale para seus proprietários.</p>
      <ul>
        <li><b>Ativos</b>: tudo o que tem valor e que a empresa possui, do caixa a um forno.</li>
        <li><b>Passivos</b>: o que ela deve a terceiros, como um empréstimo ou uma conta a pagar.</li>
        <li><b>Patrimônio líquido</b>: o valor da empresa para seus proprietários, o que sobraria se todos os ativos fossem vendidos e todas as dívidas pagas.</li>
      </ul>
      <p>Os três estão ligados: <b>ativos = passivos + patrimônio líquido</b>. A figura registra as primeiras transações da ${N}. Ações vendidas à fundadora e a um investidor aumentam o caixa e o patrimônio líquido juntos; um empréstimo aumenta o caixa e os passivos; comprar equipamento à vista troca um ativo por outro; argila comprada a prazo acrescenta estoque e uma dívida com o fornecedor; um mês lucrativo acrescenta caixa e patrimônio líquido. Depois de cada uma, os dois lados ficam equilibrados, terminando em ${$(M.LEDGER.at(-1)[0])} = ${$(M.LEDGER.at(-1)[1])} + ${$(M.LEDGER.at(-1)[2])}.</p>
      <p>As empresas registram <b>todas</b> as suas transações e as resumem em relatórios e demonstrações financeiras. Estes servem para acompanhar a saúde financeira da empresa, orientar decisões, dar informações precisas a acionistas, investidores e credores e cumprir leis e regras de divulgação. Os <b>princípios contábeis geralmente aceitos (GAAP)</b> exigem que as corporações que vendem ações ao público divulguem todas as informações financeiras positivas e negativas de forma consistente, a cada período de apuração: em geral a cada trimestre (três meses) ou a cada ano.</p>
      <p>Os consumidores também fazem transações (receber renda, comprar, poupar, tomar empréstimos) que mudam seus próprios ativos, passivos e <b>patrimônio líquido</b>. Ninguém os obriga a registrá-las, mas um sistema organizado, como um <b>orçamento</b>, ajuda a acompanhar as finanças e a tomar decisões alinhadas com seus objetivos.</p>`,
    cam: cam('ledger', { dx: -0.6, dy: 0.8, dist: 44 }), lit: 'equals', look: {}, scene: 'ledger',
    fig: "Ativos = passivos + patrimônio líquido",
  },
  {
    kicker: '3.3', title: "Departamentos de contabilidade e de finanças", sub: "quem prepara os números e quem os usa",
    body: `
      <p class="lede">O <b>departamento de contabilidade</b> identifica e registra cada transação financeira durante um período e prepara as demonstrações financeiras. Seu trabalho atende a dois públicos.</p>
      <ul>
        <li>Os <b>contadores gerenciais</b> dão informações e análises financeiras a gestores e outras partes interessadas <b>internas</b>, para planejamento e decisões: quanto custa fazer cada produto, qual linha dá lucro, como este mês se compara ao orçamento.</li>
        <li>Os <b>contadores financeiros</b> dão informações e análises financeiras principalmente às partes interessadas <b>externas</b>: acionistas, investidores e credores, que veem as demonstrações publicadas.</li>
      </ul>
      <p>O <b>departamento de finanças</b> analisa os dados compilados pelos contadores e recomenda estratégias para manter ou melhorar o desempenho financeiro da empresa: como financiar o crescimento, quanto caixa manter, quais custos cortar. A contabilidade olha para trás, para o que aconteceu; as finanças a usam para planejar o que vem depois.</p>
      <p>Em um estúdio de duas pessoas como a ${N}, uma dona faz tudo isso, com um auxiliar contábil ou um contador externo na época dos impostos. Uma grande corporação tem departamentos inteiros para cada uma dessas funções.</p>
      <p>As famílias têm a mesma necessidade em menor escala. Os consumidores podem contratar <b>consultores financeiros</b> ou <b>contadores</b> para ajudar no planejamento e nas decisões financeiras e na preparação dos impostos.</p>`,
    cam: cam('depts', { dx: -1.8, dy: -0.4, dist: 58 }), lit: 'acct', look: {}, scene: 'depts',
    fig: "Das transações às demonstrações e aos usuários",
  },
  {
    kicker: '3.4', title: "Custos iniciais", sub: "o que é preciso para abrir",
    body: `
      <p class="lede">Os <b>custos iniciais</b> são os gastos únicos para lançar um novo negócio ou produto, mais as despesas iniciais para estabelecê-lo.</p>
      <ul>
        <li>Os <b>gastos únicos</b> incluem honorários advocatícios, taxas de constituição e de licenciamento e, em alguns casos, a compra de equipamentos (vermelho na figura).</li>
        <li>As <b>despesas iniciais</b> incluem ocupação (aluguel), pesquisa e desenvolvimento, marketing, seguro e produção ou compra do primeiro estoque (azul). Todas elas se tornam custos <b>recorrentes</b> quando a empresa começa a operar.</li>
      </ul>
      <p>A fundadora da ${N} listou os seus antes de assinar o contrato de aluguel:</p>
      ${startTable}
      <p>São ${$(M.ONE_TIME)} de gastos únicos e ${$(M.INITIAL)} de despesas iniciais: ${$(M.STARTUP_TOTAL)} antes de vender a primeira caneca. Parte disso compra coisas que o estúdio mantém (o forno, a marca, a argila na prateleira), que aparecerão no balanço patrimonial como ativos; o resto é gasto e passa a fazer parte das despesas do primeiro ano.</p>`,
    cam: cam('startup', { dy: 0.5, dist: 50 }), lit: 'onetime', look: {}, scene: 'startup',
    fig: "Custos iniciais, somados",
  },
  {
    kicker: '3.4', title: "Custos recorrentes", sub: "diretos ou indiretos, fixos ou variáveis",
    body: `
      <p class="lede">Depois de aberta, uma empresa paga <b>custos recorrentes</b> e os classifica de duas maneiras.</p>
      <ul>
        <li>Os <b>custos diretos</b> estão ligados à produção ou à entrega de bens ou serviços específicos. Os <b>custos indiretos</b>, também chamados de <b>despesas operacionais</b>, são os custos de manter a empresa funcionando.</li>
        <li>Os <b>custos fixos</b> não mudam com o nível de produção ou de serviço. Os <b>custos variáveis</b> aumentam quando a produção ou o serviço aumenta.</li>
      </ul>
      <p>Uma empresa que fabrica bens chama seus custos diretos de <b>custo das mercadorias vendidas (CMV; COGS, em inglês)</b>: matérias-primas, suprimentos de produção, salários e benefícios da produção e o custo de operar a unidade produtiva. O CMV pode ser fixo ou variável: o aluguel de uma fábrica é fixo, as matérias-primas são variáveis. Uma empresa que presta serviços chama seus custos diretos de <b>custo dos serviços prestados</b>: mão de obra direta, viagens e materiais usados para entregar o serviço.</p>
      ${costTable}
      <p>As despesas operacionais (ocupação, salários e benefícios de escritório e vendas, marketing e publicidade, materiais, serviços públicos, manutenção, seguro) costumam ser fixas. Na figura, os custos fixos da ${N} ficam em ${$(M.FIXED)} por mês, enquanto seus custos totais sobem ${$(M.VC)} a cada caneca.</p>
      <p>O <b>seguro</b> protege empresas e consumidores contra perdas financeiras causadas por acidentes, lesões ou danos materiais. Alguns seguros são obrigatórios, como o <b>seguro de acidentes de trabalho (workers’ compensation)</b>, que as leis estaduais exigem da maioria dos empregadores; boa parte dos demais é opcional. Empresas e consumidores diferem quanto ao risco que aceitam correr e quanto pagam para reduzi-lo.</p>`,
    cam: cam('costs', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'tc', look: {}, scene: 'costs',
    fig: "Custos fixos e variáveis",
  },
  {
    kicker: '3.5', title: "Atingir o ponto de equilíbrio", sub: "e por que uma nova empresa busca capital",
    body: `
      <p class="lede">Muitos empreendedores pagam o início do negócio primeiro por <b>bootstrapping</b> (as próprias economias), empréstimos bancários pessoais ou crédito pessoal. Se isso basta depende de dois números: os custos iniciais e quanto tempo levará para <b>atingir o ponto de equilíbrio</b>.</p>
      <p>Uma empresa atinge o ponto de equilíbrio quando vende, em um período, apenas o suficiente para cobrir todos os seus custos desse período. Cada caneca é vendida por ${$(M.PRICE)} e custa ${$(M.VC)} em custos variáveis, então sobram ${$(M.CM)} para os custos fixos de ${$(M.FIXED)} por mês:</p>
      <p class="eq">quantidade de equilíbrio = custos fixos ÷ (preço − custo variável por unidade) = ${$(M.FIXED)} ÷ ${$(M.CM)} = <b>${M.BE} canecas por mês</b></p>
      <p>Abaixo de ${M.BE} canecas o estúdio perde dinheiro (vermelho na figura); acima disso, cada caneca extra acrescenta ${$(M.CM)} de lucro (azul).</p>
      <p>Uma empreendedora compara os recursos pessoais com as necessidades iniciais da empresa e busca <b>capital financeiro externo</b> (dinheiro de terceiros) se não consegue pagar os custos iniciais e os custos operacionais por tempo suficiente para chegar ao ponto de equilíbrio. A fundadora da ${N} tinha ${$(M.OWNER)} de economias para ${$(M.STARTUP_TOTAL)} de custos iniciais, ${$(M.SHORT)} a menos do que o necessário antes de um único mês de operação.</p>
      <p>As empresas <b>já estabelecidas</b> também buscam capital: para desenvolver novos produtos, substituir ativos fixos e aumentar o volume de vendas e a receita. Empresas novas e estabelecidas tomam empréstimos para administrar o <b>fluxo de caixa</b>, pois a receita pode chegar de forma irregular, enquanto as despesas sempre precisam ser pagas.</p>`,
    cam: cam('breakeven', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'be', look: {}, scene: 'breakeven',
    fig: "A receita encontra os custos totais",
  },
  {
    kicker: '3.5', title: "Empréstimos e participação societária", sub: "de onde vem o capital financeiro",
    body: `
      <p class="lede">A maior parte do capital financeiro é um <b>empréstimo</b> ou um <b>financiamento por capital próprio (equity)</b>.</p>
      <ul>
        <li>Um <b>empréstimo empresarial</b>, como um empréstimo pessoal, deve ser pago com juros. Os juros são uma despesa da empresa, e uma taxa maior ou um empréstimo maior aumenta o custo de tomar dinheiro emprestado.</li>
        <li>O <b>financiamento por capital próprio</b> significa emitir (vender) <b>ações</b> de propriedade. A empresa abre mão de parte do controle sobre as decisões e de uma parcela dos lucros futuros em favor dos investidores, que passam a ser sócios.</li>
      </ul>
      <p>Quem pode fornecer o quê depende da idade da empresa:</p>
      <ul>
        <li>As <b>empresas novas</b>, em geral com menos de dois anos, muitas vezes tomam emprestado de amigos e familiares dos donos, ou vendem ações a amigos, familiares ou investidores externos.</li>
        <li>As <b>empresas estabelecidas</b>, em geral com pelo menos dois anos, receita comprovada e capacidade de pagamento, podem obter empréstimos em bancos comerciais.</li>
        <li>As <b>corporações</b> podem emitir <b>títulos de dívida (bonds)</b> ou <b>ações</b>. Um título é um empréstimo de um investidor à empresa. Uma ação é uma parte da propriedade, que pode ser vendida em âmbito privado ou público.</li>
      </ul>
      <p>A ${N} precisava de ${$(M.NEED)}: ${$(M.STARTUP_TOTAL)} de custos iniciais e uma reserva de caixa de ${$(M.RESERVE)} para sustentá-la até as vendas passarem do ponto de equilíbrio. A fundadora investiu suas economias de ${$(M.OWNER)} em ações; um investidor-anjo pagou ${$(M.INVESTOR)} por ${pc(M.STAKE, 0)} das ações; e a tia da fundadora emprestou ${$(M.LOAN)} a ${pc(M.RATE, 0)} ao ano, ${$(M.REPAY)} deles a serem devolvidos no fim de cada ano. Um banco ainda não era uma opção: o estúdio não tinha histórico de receita.</p>`,
    cam: cam('capital', { dy: 0.4, dist: 50 }), lit: 'investor', look: {}, scene: 'capital',
    fig: "O que o início exige e quem pagou",
  },
  {
    kicker: '3.5', title: "O que recebem credores e investidores", sub: "renda, ganhos de capital, taxa de retorno e risco",
    body: `
      <p class="lede">Em troca de seu capital, credores e investidores recebem <b>ativos financeiros</b>: empréstimos (incluindo títulos) ou ações. Estes podem ser revendidos a terceiros em um <b>mercado secundário</b>.</p>
      <ul>
        <li>Os <b>credores</b> ganham juros. Um título paga juros a quem o detém; um consumidor que compra um título corporativo no mercado secundário passa a ser credor da empresa.</li>
        <li>Os <b>investidores</b> podem receber <b>dividendos</b>, sua parte dos lucros, embora algumas corporações reinvistam seus ganhos em vez de pagar dividendos. Um consumidor que compra uma ação no mercado secundário se torna acionista.</li>
        <li>Vender um ativo por mais do que foi pago gera um <b>ganho de capital</b>. Os preços de títulos e ações variam com o desempenho da empresa, a demanda dos investidores e as forças PESTEL.</li>
      </ul>
      <p class="eq">taxa de retorno anual = (renda + ganho de capital) ÷ preço pago</p>
      <p>Uma ação comprada por ${$2(S.buy)} paga um dividendo de ${$2(S.div)} e é vendida um ano depois por ${$2(S.sell)} (a figura, hipotética): (${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = <b>${pc(S.ret)}</b>. Um título de ${$(Bd.face)} que paga ${pc(Bd.coupon, 0)} de juros, comprado por ${$(Bd.buy)} e vendido por ${$(Bd.sell)}: (${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = <b>${pc(Bd.ret)}</b>. Uma ação comprada por ${$2(M.SHARE_LOSS.buy)} que não paga nada e cai para ${$2(M.SHARE_LOSS.sell)} rende <b>${pc(M.SHARE_LOSS.ret)}</b>.</p>
      <p>Ambos correm o risco de perda se a empresa for mal. Os credores perdem se ela não consegue pagar juros ou quitar a dívida; os investidores perdem dividendos e valor das ações quando os lucros caem, e podem perder toda a sua participação se ela fechar. As pessoas diferem quanto à <b>tolerância ao risco</b>: algumas financiam ideias arriscadas e não testadas, outras são cautelosas. Todos esperam uma <b>taxa de retorno maior por um ativo mais arriscado</b>, e por isso o capital próprio em uma startup precisa prometer muito mais do que um empréstimo a uma empresa estabelecida.</p>`,
    cam: cam('returns', { dx: -2.2, dy: 0.2, dist: 70 }), lit: 'rets', look: {}, scene: 'returns',
    fig: "O retorno de um ano de uma ação",
  },
  {
    kicker: '3.5', title: "O pitch", sub: "convencer credores e investidores",
    body: `
      <p class="lede">Credores e investidores costumam pedir um <b>plano de negócios</b> antes de financiar: a proposta de valor, a pesquisa de mercado, a estratégia de marketing e as projeções financeiras que justificam um pedido, uma taxa de retorno e um nível de risco específicos. O dono então o condensa em um <b>pitch</b> bem elaborado.</p>
      <p>Um pedido tem mais chance de sucesso quando a empresa mostra evidências de <b>adequação do produto ao mercado (product-market fit)</b> (os clientes querem o que ela faz) e uma base para suas projeções. Os financiadores preferem menor risco e retornos projetados maiores. Também avaliam as qualificações da equipe de liderança e se a proposta de valor e a missão da empresa combinam com seus próprios objetivos.</p>
      <p>Para uma empresa <b>estabelecida</b>, credores e investidores confiam em seus relatórios e projeções financeiras, junto com dados externos do setor, para estimar uma <b>avaliação econômica</b>: quanto vale a empresa, e portanto uma parte dela, e se ela consegue pagar um empréstimo.</p>
      <p>O investidor da ${N} pagou ${$(M.INVESTOR)} por ${pc(M.STAKE, 0)} das ações. Esse preço avalia o estúdio inteiro, depois do investimento, em ${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = <b>${$(M.POST)}</b>, muito mais do que os ${$(M.STOCK)} pagos pelas ações. A diferença é quanto o investidor acreditava que valeriam a habilidade da fundadora, seus designs e os primeiros clientes.</p>`,
    cam: cam('pitch', { dx: -1.8, dist: 64 }), lit: 'stake', look: {}, scene: 'pitch',
    fig: "O plano e o que a participação implica",
  },
  {
    kicker: '3.6', title: "A demonstração de resultados", sub: "receita, custos e o resultado final",
    body: `
      <p class="lede">Uma <b>demonstração de resultados</b>, ou <b>demonstração de lucros e perdas</b>, compara a receita total de uma empresa com seus custos totais em um período para encontrar o lucro ou o prejuízo líquido. Em geral mostra vários períodos lado a lado para comparação.</p>
      ${isTable}
      <ul>
        <li><b>Receita</b>: a renda das atividades principais da empresa, suas vendas de bens e serviços.</li>
        <li><b>Lucro bruto</b> = receita − custo das mercadorias vendidas: o lucro depois de descontar apenas os custos diretos de produção.</li>
        <li>As <b>despesas operacionais</b> são os custos indiretos, agrupados em despesas de vendas (publicidade, salários dos vendedores) e despesas gerais e administrativas (salários do escritório, aluguel do escritório, seguro). A pesquisa e o desenvolvimento também entram.</li>
        <li><b>Lucro operacional</b> = lucro bruto − despesas operacionais: a renda antes dos juros e dos impostos.</li>
        <li>A <b>despesa de juros</b> é o custo de tomar dinheiro emprestado, por meio de empréstimos ou títulos. <b>Lucro antes dos impostos</b> = lucro operacional − despesa de juros.</li>
        <li>Se o lucro antes dos impostos é positivo, a empresa deve <b>impostos</b> sobre ele (aqui, ${pc(M.TAX, 0)} por hipótese).</li>
        <li><b>Lucro líquido</b> (renda depois dos impostos) = lucro antes dos impostos − impostos: o <b>resultado final</b>, o que os donos ganharam no período.</li>
      </ul>
      <p>A demonstração também destaca juros, impostos e despesas <b>não recorrentes</b>, como os ${$(M.FEES)} de taxas iniciais da ${N} no Ano 1, que não voltarão.</p>`,
    cam: cam('income', { dx: 0.6, dy: 0.3, dist: 52 }), lit: 'net', look: {}, scene: 'income',
    fig: "Da receita ao resultado final",
  },
  {
    kicker: '3.6', title: "Margens de lucro", sub: "avaliar o desempenho pela demonstração de resultados",
    body: `
      <p class="lede">Gestores, donos, credores e investidores usam a demonstração de resultados para acompanhar as tendências de receita e custos, avaliar a rentabilidade e decidir como melhorá-la. Três margens relacionam cada tipo de lucro com a receita.</p>
      <ul>
        <li><b>Margem de lucro bruto</b> = lucro bruto ÷ receita: quão bem a empresa define preços e administra seus custos diretos.</li>
        <li><b>Margem de lucro operacional</b> = lucro operacional ÷ receita: quão bem ela faz marketing e vende, conduz a administração e controla as despesas operacionais.</li>
        <li><b>Margem de lucro líquido</b> = lucro líquido ÷ receita: a rentabilidade geral, a parcela da receita que chega aos donos como renda.</li>
      </ul>
      ${mTable}
      <p>A margem bruta do Ano 2 subiu embora a argila custasse ${$(Y2.vc - Y1.vc)} a mais por caneca, porque o aluguel fixo da oficina foi diluído em mais canecas. A margem líquida subiu de ${pc(Y1.npm)} para ${pc(Y2.npm)}, ajudada pelo fim das taxas iniciais únicas. As margens são <b>comparadas</b> com projeções, desempenho passado e concorrentes, para avaliar se a empresa está cumprindo as expectativas.</p>
      <p>Qualquer variação pode ser medida pela <b>variação percentual</b>:</p>
      <p class="eq">variação percentual = (valor atual − valor inicial) ÷ valor inicial × 100</p>
      <p>A receita da ${N} subiu (${$(Y2.rev)} − ${$(Y1.rev)}) ÷ ${$(Y1.rev)} × 100 = <b>${M.CHG.rev.toFixed(1)}%</b>; seu lucro líquido subiu ${M.CHG.net.toFixed(0)}%, de ${$(Y1.net)} para ${$(Y2.net)}.</p>`,
    cam: cam('margins', { dx: -0.4, dy: 0.2, dist: 46 }), lit: 'my2', look: {}, scene: 'margins',
    fig: "Três margens, dois anos",
  },
  {
    kicker: '3.6', title: "Orçamentos e projeções", sub: "planejar receitas e despesas",
    body: `
      <p class="lede">Empresas e consumidores enfrentam incerteza financeira: receitas e despesas mudam com necessidades e desejos variáveis, a concorrência e as forças PESTEL. O planejamento ajuda ambos a alcançar seus objetivos.</p>
      <p>As empresas elaboram <b>demonstrações de resultados projetadas</b> e <b>orçamentos</b>: estimativas de cada despesa e da receita de um período, dadas a produção e as vendas planejadas. Elas ajudam a empresa a planejar os custos esperados, perceber quando precisará de financiamento e manter caixa suficiente para cumprir suas obrigações. Para elaborar uma:</p>
      <ul>
        <li>a <b>receita</b> é estimada a partir dos preços planejados e da pesquisa de mercado sobre a demanda dos clientes e as tendências do setor;</li>
        <li>o <b>CMV e as despesas operacionais</b>, a partir dos processos de produção planejados, do custo dos insumos da cadeia de suprimentos e de outros custos esperados: ocupação, marketing, salários de escritório e vendas, pesquisa e desenvolvimento planejados;</li>
        <li>os <b>impostos</b> são estimados sobre o lucro projetado antes dos impostos.</li>
      </ul>
      ${projTable}
      <p>Um <b>orçamento do consumidor</b> apresenta o <b>pagamento líquido</b> esperado (a renda depois dos impostos e de outras deduções) de um mês ou de um ano, e cada poupança e despesa planejada, incluindo os pagamentos de dívidas. Mostra os padrões de gastos e se a família está cumprindo suas metas: controlar dívidas, poupar para despesas futuras, doar para causas que apoia. Um exemplo hipotético:</p>
      ${budgetTable}`,
    cam: cam('plan', { dx: -0.2, dy: 0.2, dist: 47 }), lit: 'proj', look: {}, scene: 'plan',
    fig: "Ano 2 real, Ano 3 projetado",
  },
  {
    kicker: '3.7', title: "O balanço patrimonial", sub: "o que uma empresa possui, deve e vale",
    body: `
      <p class="lede">Um <b>balanço patrimonial</b> compara os ativos de uma empresa com seus passivos e o patrimônio líquido em um momento específico. Pela <b>equação do balanço patrimonial</b> (a equação contábil fundamental), ativos = passivos + patrimônio líquido.</p>
      <p>Os <b>ativos</b> são agrupados por <b>liquidez</b>, a facilidade com que cada um se converte em dinheiro:</p>
      <ul>
        <li>os <b>ativos circulantes</b> (caixa, investimentos de curto prazo, <b>contas a receber</b> (o dinheiro que os clientes devem), estoque) são muito líquidos e financiam as operações do dia a dia;</li>
        <li>os <b>ativos de longo prazo</b> (ativos fixos como equipamentos e fábricas, e investimentos de longo prazo) são menos líquidos;</li>
        <li>os <b>ativos intangíveis</b> (patentes, nomes de marca, marcas registradas) não são físicos, mas têm valor porque representam receita potencial.</li>
      </ul>
      <p>Os <b>passivos</b> são agrupados pelo vencimento. Os <b>passivos circulantes</b> devem ser pagos em até um ano: <b>contas a pagar</b> (o dinheiro devido a fornecedores), dívidas de curto prazo, os pagamentos deste ano da dívida de longo prazo e as despesas operacionais acumuladas (não pagas). Os <b>passivos de longo prazo</b> (financiamentos imobiliários, empréstimos bancários, títulos de longo prazo) vencem depois de um ano.</p>
      <p>O <b>patrimônio líquido</b>, o valor líquido da empresa, é ativos menos passivos: em geral o capital social mais os <b>lucros acumulados</b>, os lucros mantidos em vez de pagos como dividendos. Os lucros acumulados da ${N} cresceram pelo lucro líquido de ${$(Y2.net)} do Ano 2 menos o dividendo de ${$(Y2.div)}.</p>
      ${bsTable}`,
    cam: cam('balance', { dy: 0.6, dist: 50 }), lit: 'bsequal', look: {}, scene: 'balance',
    fig: "Ativos = passivos + patrimônio líquido",
  },
  {
    kicker: '3.7', title: "Como ler um balanço patrimonial", sub: "patrimônio líquido, capital de giro e dívida",
    body: `
      <p class="lede">Gestores e donos dentro da empresa, e credores e investidores fora dela, leem o balanço patrimonial para avaliar sua situação financeira em um momento, como o fim de um ano ou trimestre. Compará-lo com a mesma data de anos anteriores mostra a tendência.</p>
      <p>Um balanço patrimonial mostra:</p>
      <ul>
        <li>se a empresa tem um <b>patrimônio líquido positivo</b> (patrimônio acima de zero): o da ${N} subiu de ${$(BS1.EQ)} para ${$(BS2.EQ)};</li>
        <li>se ela tem <b>capital de giro</b> suficiente para financiar as operações do dia a dia, ou seja, se os ativos circulantes igualam ou superam os passivos circulantes: o da ${N} era ${$(BS1.CA)} − ${$(BS1.CL)} = ${$(BS1.WC)} no fim do Ano 1 e ${$(BS2.WC)} no fim do Ano 2;</li>
        <li>se sua <b>dívida</b> está em linha com a de empresas semelhantes: seus passivos eram ${$(BS2.L)}, cerca de ${BS2.DE.toFixed(2)} dólar para cada dólar de patrimônio líquido.</li>
      </ul>
      <p>O terceiro caso da figura é um estúdio rival hipotético com ${$(M.DISTRESS.CA)} de ativos circulantes contra ${$(M.DISTRESS.CL)} de passivos circulantes: um capital de giro de ${$(M.DISTRESS.WC)}. Ele não consegue pagar as contas que vencem este ano com o que pode converter em dinheiro este ano.</p>
      <p>Quando uma empresa não consegue chegar a ativos circulantes suficientes para financiar as operações, seus donos podem encerrá-la ou recorrer à <b>falência</b>: um processo legal pelo qual uma empresa pode liquidar ativos, eliminar ou quitar dívidas e fechar ou se reorganizar sob supervisão judicial. (Nos Estados Unidos, o Chapter 7 do Bankruptcy Code trata da liquidação e o Chapter 11, da reorganização.)</p>`,
    cam: cam('wc', { dy: 0.6, dist: 42 }), lit: 'cl', look: {}, scene: 'wc',
    fig: "Capital de giro",
  },
  {
    kicker: '3.7', title: "Patrimônio líquido pessoal", sub: "um balanço patrimonial para uma família",
    body: `
      <p class="lede">Uma família também tem um balanço patrimonial. O <b>patrimônio líquido pessoal</b> soma todos os ativos da família (poupança e investimentos, imóveis, bens pessoais) e subtrai todos os seus passivos. Costuma ser calculado para um domicílio, que pode incluir mais de uma pessoa.</p>
      ${nwTable}
      <p>O patrimônio líquido desta família hipotética é ${$(HH.A)} − ${$(HH.L)} = <b>${$(HH.NW)}</b>. Quitar o saldo de ${$(L(M.HH_L, "saldo do cartão de crédito"))} do cartão de crédito com a poupança não o alteraria (o caixa e a dívida caem no mesmo valor); poupar mais de cada contracheque, ou a valorização da conta de aposentadoria, alteraria.</p>
      <p>O patrimônio líquido importa em dois momentos em particular:</p>
      <ul>
        <li><b>Tomar empréstimo</b>: os credores podem pedir o patrimônio líquido de uma família como parte do pedido de empréstimo, como sinal de que ela poderia pagar.</li>
        <li><b>Aposentar-se</b>: consumidores e planejadores financeiros usam o patrimônio líquido para avaliar se alguém poupou o bastante para parar de trabalhar.</li>
      </ul>`,
    cam: cam('networth', { dy: 0.5, dist: 48 }), lit: 'nw', look: {}, scene: 'networth',
    fig: "Ativos menos passivos",
  },
  {
    kicker: '3.8', title: "A demonstração de fluxo de caixa", sub: "entrada e saída de caixa em um período",
    body: `
      <p class="lede">Uma <b>demonstração de fluxo de caixa</b> mostra como o dinheiro que entrou e saiu mudou o saldo de caixa da empresa em um período de apuração. As empresas acompanham o caixa de perto para ter certeza de que conseguem pagar as despesas recorrentes (folha de pagamento, aluguel), quitar os credores e enfrentar imprevistos.</p>
      <ul>
        <li>As <b>entradas de caixa</b> aumentam o saldo: pagamentos de clientes, juros ou dividendos recebidos de investimentos, dinheiro da venda de ativos da empresa e novo capital financeiro, como um novo empréstimo.</li>
        <li>As <b>saídas de caixa</b> o diminuem: pagamentos a funcionários e fornecedores, juros de empréstimos, impostos, compras de ativos, pagamentos de dívidas e dividendos.</li>
      </ul>
      ${cfTable}
      <p>As demonstrações costumam agrupar as linhas em três: <b>operacional</b> (o negócio do dia a dia: ${$(CF2.operating)}), <b>de investimento</b> (compra ou venda de ativos de longo prazo: ${$(CF2.investing)}) e <b>de financiamento</b> (empréstimos, ações e dividendos: ${$(CF2.financing)}). O fluxo de caixa líquido liga os dois balanços patrimoniais: ${$(M.CASH1)} + (${$(CF2.net)}) = ${$(M.CASH2)}, o caixa do balanço patrimonial no fim do Ano 2.</p>
      <p>O fluxo de caixa pode ser positivo ou negativo em um período. O da ${N} foi negativo no Ano 2.</p>`,
    cam: cam('cash', { dx: 0.2, dy: 0.2, dist: 46 }), lit: 'cfo', look: {}, scene: 'cash',
    fig: "O caixa do Ano 2, do início ao fim",
  },
  {
    kicker: '3.8', title: "Lucro não é caixa", sub: "como as partes interessadas usam a demonstração de fluxo de caixa",
    body: `
      <p class="lede">A demonstração de fluxo de caixa diz às partes interessadas se uma empresa consegue cumprir suas obrigações: pagar funcionários, fornecedores, credores e acionistas. Uma empresa lucrativa ainda pode ficar sem caixa.</p>
      <p>A ${N} lucrou ${$(Y2.net)} no Ano 2, mas seu caixa caiu ${$(-CF2.net)}. A figura percorre o caminho de um para o outro:</p>
      ${bridgeTable}
      <p>Vendas a prazo contam como receita antes de o dinheiro chegar; a argila comprada para a prateleira custa caixa antes de ser custo das mercadorias vendidas; um forno é pago de uma vez, mas não é despesa operacional; e o principal do empréstimo e os dividendos saem da conta bancária sem passar pela demonstração de resultados.</p>
      <p>Um <b>fluxo de caixa negativo</b> pode indicar que a empresa não consegue pagar suas despesas correntes e pode levar ao fechamento ou à falência <b>mesmo que o lucro líquido seja positivo</b>. Para continuar operando, a empresa pode precisar captar mais recursos, receber mais rápido suas contas a receber ou obter melhores condições de fornecedores e credores. A ${N} poderia pedir que seus clientes de atacado pagassem em 15 dias em vez de 30, ou pedir ao fornecedor de argila mais prazo para pagar.</p>`,
    cam: cam('bridge', { dx: 0.2, dy: 0.0, dist: 48 }), lit: 'bnet', look: {}, scene: 'bridge',
    fig: "Do lucro líquido à variação do caixa",
  },
  {
    kicker: '3.9', title: "Ética e relatórios financeiros", sub: "por que a fraude tenta, e o que a impede",
    body: `
      <p class="lede">As práticas financeiras antiéticas incluem o <b>mau uso de fundos</b>, a <b>sonegação fiscal</b>, o <b>desvio de recursos (embezzlement)</b> (roubar dinheiro que se tem a confiança de administrar), o <b>suborno</b>, a <b>falta de transparência</b> e a <b>fraude</b>, que pode incluir a falsificação de demonstrações financeiras.</p>
      <p>Por que alguém faria isso? O acesso a grandes somas do caixa de uma empresa tenta as pessoas a desviar recursos, usar mal fundos ou falsificar registros em benefício próprio. E uma empresa ou seus gestores financeiros podem tentar influenciar o preço de suas ações, conseguir melhores condições de empréstimo ou evitar impostos, apresentando suas finanças às partes interessadas e ao governo como melhores ou piores do que são. Na figura, ${$(M.FAKE)} de vendas inventadas elevariam o lucro líquido declarado da ${N} de ${$(Y2.net)} para ${$(M.COOKED.net)} (hipotético), até que uma auditoria encontrasse clientes que não existem.</p>
      <p>O que incentiva a honestidade:</p>
      <ul>
        <li><b>Leis.</b> Mau uso de fundos, sonegação fiscal, desvio de recursos, suborno e fraude são ilegais na maioria dos países, embora as leis e as punições variem. Pela lei dos EUA, as corporações de capital aberto devem ter seus registros financeiros <b>auditados todo ano por empresas de contabilidade independentes</b>. As regras dos mercados financeiros buscam dar aos investidores informações precisas e protegê-los de fraudes. Depois das fraudes na Enron (falida em 2001) e na WorldCom (2002), o Congresso aprovou o Sarbanes-Oxley Act de 2002, que obriga os principais executivos a certificar os relatórios financeiros de suas empresas.</li>
        <li><b>Códigos profissionais.</b> As organizações de contadores e gestores financeiros mantêm códigos de ética que enfatizam honestidade, integridade, transparência, objetividade e confidencialidade.</li>
        <li><b>Controles internos.</b> As empresas definem códigos de conduta, exigências de auditoria e regras para lidar com dinheiro, como ter duas pessoas contando o caixa e manter quem registra os pagamentos separado de quem os faz.</li>
      </ul>`,
    cam: cam('ethics', { dx: 1.2, dy: 0.2, dist: 60 }), lit: 'controls', look: {}, scene: 'ethics',
    fig: "Lucro verdadeiro e lucro declarado",
  },
];

export const PLATES = {
  is: { text: "A demonstração de resultados: a receita menos os custos em um período, até o lucro líquido.", facts: () => [["receita, Ano 2", $(Y2.rev)], ["lucro líquido", $(Y2.net)], ["margem de lucro líquido", pc(Y2.npm)]] },
  bs: { text: "O balanço patrimonial: um retrato de ativos, passivos e patrimônio líquido em uma data.", facts: () => [['assets', $(BS2.A)], ['liabilities', $(BS2.L)], ["patrimônio líquido", $(BS2.EQ)]] },
  cfs: { text: "A demonstração de fluxo de caixa: o dinheiro que entra e sai em um período, do saldo inicial ao final.", facts: () => [["início do Ano 2", $(M.CASH1)], ["fluxo de caixa líquido", $(CF2.net)], ["fim do Ano 2", $(M.CASH2)]] },
  ledgerbase: { text: "Os livros contábeis: cada transação é registrada de modo que os dois lados da equação mudam juntos.", facts: () => [["transações mostradas", `${M.TXNS.length}`]] },
  assets: { text: "Ativos: tudo o que tem valor e que a empresa possui, aqui sobretudo caixa no início, depois o forno, a marca registrada e a argila.", facts: s => [["ativos agora", $(M.LEDGER[M.txNow(M.clk(s)).k][0])]] },
  liabilities: { text: "Passivos: o que a empresa deve, aqui o empréstimo e a conta do fornecedor.", facts: s => [["passivos agora", $(M.LEDGER[M.txNow(M.clk(s)).k][1])]] },
  equity: { text: "Patrimônio líquido: o valor da empresa para seus proprietários, aumentado pela venda de ações e pelos lucros.", facts: s => [["patrimônio líquido agora", $(M.LEDGER[M.txNow(M.clk(s)).k][2])]] },
  equals: { text: "Ativos = passivos + patrimônio líquido, depois de cada transação.", facts: s => { const [A, L2, E] = M.LEDGER[M.txNow(M.clk(s)).k]; return [['assets', $(A)], ["passivos + patrimônio líquido", `${$(L2)} + ${$(E)}`]]; } },
  records: { text: "Transações financeiras: compra de recursos, pagamentos de clientes, lucros pagos aos proprietários, poupança e empréstimos.", facts: () => [] },
  acct: { text: "O departamento de contabilidade identifica e registra cada transação de um período e prepara as demonstrações financeiras.", facts: () => [['serves', "gestores (contadores gerenciais) e terceiros (contadores financeiros)"]] },
  statements: { text: "As demonstrações financeiras: a demonstração de resultados, o balanço patrimonial e a demonstração de fluxo de caixa.", facts: () => [["as empresas de capital aberto divulgam", "por trimestre ou por ano (GAAP)"]] },
  finance: { text: "O departamento de finanças analisa os dados dos contadores e recomenda estratégias para manter ou melhorar o desempenho.", facts: () => [] },
  internal: { text: "As partes interessadas internas, gestores e donos, usam a contabilidade gerencial para planejar e decidir.", facts: () => [] },
  external: { text: "As partes interessadas externas, acionistas, investidores e credores, dependem da contabilidade financeira.", facts: () => [] },
  startbase: { text: `Os custos iniciais da ${N}, antes de vender a primeira caneca.`, facts: () => [['one-time', $(M.ONE_TIME)], ["despesas iniciais", $(M.INITIAL)], ['total', $(M.STARTUP_TOTAL)]] },
  onetime: { text: "Gastos únicos: honorários advocatícios, taxas de constituição e de licenciamento e equipamentos.", facts: () => M.STARTUP.filter(s => s.kind === 'one').map(s => [s.what, $(s.v)]) },
  initial: { text: "Despesas iniciais, que se tornam recorrentes quando a empresa opera.", facts: () => M.STARTUP.filter(s => s.kind === 'init').map(s => [s.what, $(s.v)]) },
  fc: { text: "Os custos fixos não mudam com a produção: o aluguel da oficina (direto) e as despesas operacionais (indiretas).", facts: () => [["aluguel da oficina", $(M.RENT)], ["despesas operacionais", $(M.OPEX)], ["custos fixos por mês", $(M.FIXED)]] },
  tc: { text: `Custos totais = custos fixos + custo variável por caneca × canecas.`, facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ["custos totais", $(M.tc(q))]]; } },
  vc: { text: "Os custos deste mês, divididos em parte fixa e parte variável, que cresce a cada caneca.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['fixed', $(M.FIXED)], ['variable', `${q} × ${$(M.VC)} = ${$(q * M.VC)}`]]; } },
  tr: { text: "Receita = preço × canecas vendidas.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['revenue', $(M.tr(q))]]; } },
  tc2: { text: "Custos totais: custos fixos mais custos variáveis.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [["custos totais", $(M.tc(q))]]; } },
  be: { text: "Ponto de equilíbrio: a quantidade em que a receita apenas cobre todos os custos do período.", facts: () => [["custos fixos ÷ (preço − custo variável)", `${$(M.FIXED)} ÷ ${$(M.CM)}`], ['break-even', `${M.BE} canecas por mês`]] },
  gap: { text: "Lucro (azul) ou prejuízo (vermelho): receita menos custos totais nesta produção.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], [q < M.BE ? 'loss' : 'profit', $(Math.abs(M.tr(q) - M.tc(q)))]]; } },
  capbase: { text: "Capital financeiro: o dinheiro que uma empresa capta para começar e para funcionar até atingir o ponto de equilíbrio.", facts: () => [['needed', $(M.NEED)], ['raised', $(M.RAISED)]] },
  need: { text: "O que o início exigiu: os custos iniciais mais uma reserva de caixa para cobrir os custos operacionais até as vendas passarem do ponto de equilíbrio.", facts: () => [["custos iniciais", $(M.STARTUP_TOTAL)], ["reserva de caixa", $(M.RESERVE)]] },
  owner: { text: "Bootstrapping: as próprias economias da fundadora, investidas em ações.", facts: () => [['savings', $(M.OWNER)], ['ownership', pc(1 - M.STAKE, 0)]] },
  investor: { text: "Financiamento por capital próprio: o investidor passa a ser sócio, dividindo lucros futuros e parte do controle.", facts: () => [['paid', $(M.INVESTOR)], ['shares', pc(M.STAKE, 0)]] },
  loan: { text: "Um empréstimo da família: pago com juros, que são uma despesa da empresa.", facts: () => [['principal', $(M.LOAN)], ['interest', `${pc(M.RATE, 0)} por ano`], ['repaid', `${$(M.REPAY)} por ano`]] },
  price: { text: "O preço de uma ação ao longo do ano em que é mantida (hipotético). Os preços variam com o desempenho, a demanda dos investidores e as forças PESTEL.", facts: s => { const m = M.monthAt(M.clk(s)); return [['month', m.toFixed(1)], ['price', $2(M.priceAt(m))]]; } },
  rets: { text: "Taxa de retorno anual = (renda + ganho de capital) ÷ preço pago.", facts: () => [['share', `(${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = ${pc(S.ret)}`], ['bond', `(${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = ${pc(Bd.ret)}`], ["ação que caiu", pc(M.SHARE_LOSS.ret)]] },
  plan: { text: "O plano de negócios: proposta de valor, pesquisa de mercado, estratégia de marketing, projeções financeiras e a equipe por trás dele.", facts: () => [] },
  stake: { text: "A propriedade depois do investimento. O preço do investidor implica uma avaliação do estúdio inteiro.", facts: () => [['founder', pc(1 - M.STAKE, 0)], ['investor', pc(M.STAKE, 0)], ['valuation', `${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`]] },
  isbars: { text: "O que sobra em cada etapa: receita, lucro bruto, lucro operacional.", facts: () => [["lucro bruto, Ano 2", $(Y2.gp)], ["lucro operacional, Ano 2", $(Y2.op)]] },
  isded: { text: "O que cada custo consome: custo das mercadorias vendidas, despesas operacionais, juros, impostos.", facts: () => [["CMV, Ano 2", $(Y2.cogs)], ["despesas operacionais", $(Y2.opexT)], ['interest', $(Y2.interest)], ['taxes', $(Y2.tax)]] },
  net: { text: "Lucro líquido, o resultado final: lucro antes dos impostos menos impostos.", facts: () => [["Ano 1", $(Y1.net)], ["Ano 2", $(Y2.net)]] },
  my1: { text: "As margens do Ano 1.", facts: () => [['gross', pc(Y1.gpm)], ['operating', pc(Y1.opm)], ['net', pc(Y1.npm)]] },
  my2: { text: "As margens do Ano 2: todas mais altas.", facts: () => [['gross', pc(Y2.gpm)], ['operating', pc(Y2.opm)], ['net', pc(Y2.npm)]] },
  actual: { text: "O Ano 2 como aconteceu.", facts: () => [['revenue', $(Y2.rev)], ["lucro líquido", $(Y2.net)]] },
  proj: { text: "O Ano 3 projetado: estimativas a partir dos planos de preços, da pesquisa de mercado e dos custos planejados.", facts: () => [['revenue', $(Y3.rev)], ["lucro líquido", $(Y3.net)], ["margem de lucro líquido", pc(Y3.npm)]] },
  bsbase: { text: `O balanço patrimonial da ${N} no fim do Ano 1 e do Ano 2.`, facts: () => [["total de ativos", `${$(BS1.A)} → ${$(BS2.A)}`]] },
  bsa: { text: "Ativos por liquidez: circulantes (caixa, contas a receber, estoque), de longo prazo (equipamentos), intangíveis (a marca registrada).", facts: () => [['current', $(BS2.CA)], ['long-term', $(BS2.LA)], ['intangible', $(BS2.IA)]] },
  bsl: { text: "Passivos por vencimento: circulantes (em até um ano) e de longo prazo.", facts: () => [['current', $(BS2.CL)], ['long-term', $(BS2.LL)]] },
  bse: { text: "Patrimônio líquido: capital social mais lucros acumulados.", facts: () => [['stock', $(L(BS2.eq, "capital social (ações dos donos)"))], ["lucros acumulados", $(M.RE2)]] },
  bsequal: { text: "A equação do balanço patrimonial vale em todas as datas.", facts: () => [["fim do Ano 1", `${$(BS1.A)} = ${$(BS1.L)} + ${$(BS1.EQ)}`], ["fim do Ano 2", `${$(BS2.A)} = ${$(BS2.L)} + ${$(BS2.EQ)}`]] },
  wcbase: { text: "Capital de giro = ativos circulantes − passivos circulantes.", facts: () => M.WC_CASES.map(([n, a, b]) => [n, $(a - b)]) },
  ca: { text: "Ativos circulantes: o caixa e o que se converte em dinheiro em até um ano.", facts: () => M.WC_CASES.map(([n, a]) => [n, $(a)]) },
  cl: { text: "Passivos circulantes: o que deve ser pago em até um ano.", facts: () => M.WC_CASES.map(([n, , b]) => [n, $(b)]) },
  hhbase: { text: "A demonstração de patrimônio líquido de uma família hipotética.", facts: () => [["patrimônio líquido", $(HH.NW)]] },
  hha: { text: "Os ativos da família: poupança e investimentos, imóveis, bens.", facts: () => M.HH_A.map(([n, v]) => [n, $(v)]) },
  hhl: { text: "Os passivos da família.", facts: () => M.HH_L.map(([n, v]) => [n, $(v)]) },
  nw: { text: "Patrimônio líquido = total de ativos − total de passivos.", facts: () => [['assets', $(HH.A)], ['liabilities', $(HH.L)], ["patrimônio líquido", $(HH.NW)]] },
  cashbal: { text: "O saldo de caixa no início e no fim do Ano 2: os mesmos valores dos dois balanços patrimoniais.", facts: () => [['start', $(M.CASH1)], ['end', $(M.CASH2)]] },
  cfo: { text: "Fluxo de caixa operacional: o dinheiro recebido dos clientes menos o dinheiro pago para tocar o negócio.", facts: () => [['customers', $(CF2.customers)], ["fornecedores e funcionários", $(-CF2.supEmp)], ["juros e impostos", $(-CF2.interest - CF2.tax)], ['operating', $(CF2.operating)]] },
  cfi: { text: "Fluxo de caixa de investimento: compra ou venda de ativos de longo prazo.", facts: () => [["segundo forno", $(CF2.investing)]] },
  cff: { text: "Fluxo de caixa de financiamento: empréstimos, ações e dividendos.", facts: () => [["principal do empréstimo", $(-M.REPAY)], ['dividend', $(-Y2.div)]] },
  bni: { text: "O lucro líquido da demonstração de resultados: onde a ponte começa.", facts: () => [["lucro líquido", $(Y2.net)]] },
  badj: { text: "Lucro preso no capital de giro: vendas a prazo ainda não recebidas, estoque ainda não vendido, menos contas ainda não pagas.", facts: () => M.BRIDGE.slice(1, 4).map(([n, v]) => [n, $(v)]) },
  bother: { text: "Dinheiro que sai sem passar pela demonstração de resultados.", facts: () => M.BRIDGE.slice(4).map(([n, v]) => [n, $(v)]) },
  bnet: { text: "A variação do caixa: negativa em um ano lucrativo.", facts: () => [["fluxo de caixa operacional", $(CF2.operating)], ["fluxo de caixa líquido", $(CF2.net)]] },
  truth: { text: "O lucro líquido verdadeiro, de vendas reais.", facts: () => [["lucro líquido", $(Y2.net)], ["margem de lucro líquido", pc(Y2.npm)]] },
  cooked: { text: "Lucro líquido declarado com vendas inventadas: fraude por falsificação das demonstrações (hipotético).", facts: s => [["vendas inventadas", $(M.FAKE * M.fakeAt(M.clk(s)))], ["lucro líquido declarado", $(Y2.net + (M.COOKED.net - Y2.net) * M.fakeAt(M.clk(s)))]] },
  controls: { text: "Controles internos e verificações externas que mantêm os livros honestos.", facts: () => M.CONTROLS.map((c, i) => [`${i + 1}`, c]) },
};

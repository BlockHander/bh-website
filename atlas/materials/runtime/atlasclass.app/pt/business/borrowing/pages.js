// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APY a uma APR de 6%", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["regra dos 72", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["mínimo para abrir", ...M.VEH.map(v => money(v.min))],
  ["tarifa mensal", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "saque a qualquer momento", "saque a qualquer momento, alguns cheques", `bloqueado por ${M.VEH[2].lock} meses; multa por saque antecipado`],
  [`um ano sobre ${money(M.VEH_BIG)}`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`um ano sobre ${money(M.VEH_SMALL)}`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `juros no primeiro ano sobre ${money(M.KIND_PRINC)}`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["pontuação FICO", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["APR oferecida", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "parcela mensal", "juros totais"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "primeiro pagamento", "meses para quitar", "juros totais"], [
  [`o mínimo (${pc(C.minPct, 0)}, pelo menos ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months} (${Math.floor(M.CARD_MIN.months / 12)} anos e ${M.CARD_MIN.months % 12} meses)`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)} por mês`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "entrada", 'borrowed', 'APR', "parcela mensal", "juros totais"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Poupar e tomar empréstimos pessoais", sub: "juros recebidos, juros pagos",
    body: `
      <p class="lede">Juros são o preço do dinheiro no tempo. Quem poupa os recebe; quem toma emprestado os paga. A mesma aritmética funciona nos dois sentidos.</p>
      <p>A figura coloca ${money(M.OPEN.d)} por mês em uma conta que paga ${pc(M.OPEN.apr, 0)} ao ano, com capitalização mensal, durante ${M.OPEN.years} anos. Os depósitos somam ${money(M.OPEN_IN)} (azul). O saldo chega a ${money(M.OPEN_END)}: os outros ${money(M.OPEN_INT)} são juros (vermelho), a maior parte deles juros sobre juros anteriores.</p>
      <p>Invertendo a situação, o saldo de um cartão de crédito a ${pc(C.apr, 0)} cresce do mesmo jeito contra o tomador: pagar só o mínimo de ${money(C.B)} leva ${Math.floor(M.CARD_MIN.months / 12)} anos e custa ${money(M.CARD_MIN.interest)} em juros.</p>
      <p>Este capítulo acompanha um consumidor pelo sistema financeiro: primeiro como <b>poupador</b>, escolhendo quanto poupar e onde guardar; depois como <b>tomador de empréstimos</b>, escolhendo empréstimos, construindo crédito e administrando dívidas.</p>
      <p>Esta é a Unidade 3, Parte 1, de AP Business with Personal Finance. As Partes 1 e 2 da Unidade 3 juntas valem 25–35% da seção de múltipla escolha, e a questão dissertativa Personal Finance pede que você leia os números de uma família e recomende como ela alcança seus objetivos.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "Depósitos e os juros sobre eles",
  },
  {
    kicker: '3.1', title: "Por que as pessoas poupam", sub: "renda, gastos e metas",
    body: `
      <p class="lede">A maioria dos consumidores <b>ganha renda</b> trabalhando para uma organização: uma empresa, uma entidade sem fins lucrativos ou um governo. Outros a obtêm de trabalho autônomo, imóveis alugados, programas do governo, investimentos ou contas de aposentadoria.</p>
      <p>A renda é gasta em produtos que atendem a problemas, necessidades e desejos, e o que não é gasto pode ser <b>poupado</b>. A figura divide o pagamento líquido de um mês hipotético, ${money(P.net)}: ${money(P.spend)} gastos e ${money(M.SAVE)} poupados, ${pc(M.SAVE_RATE, 0)} do total.</p>
      <p>As pessoas poupam para:</p>
      <ul>
        <li><b>grandes compras futuras</b>: um carro, uma casa, a mensalidade da faculdade;</li>
        <li><b>emergências</b>: perder o emprego, uma doença, o conserto do carro;</li>
        <li><b>aposentadoria</b>: uma fonte de renda quando param de trabalhar.</li>
      </ul>
      <p>Os ${money(M.SAVE)} são divididos entre os três todo mês: ${P.goals.map(([n, a]) => `${money(a)} para ${n}`).join(', ')}. Depois de ${P.months} meses são ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}.</p>
      <p>Poupar com uma meta em mente é mais fácil do que poupar o que sobrar: a meta define um valor, uma data e um motivo para continuar.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "O pagamento de um mês e três metas",
  },
  {
    kicker: '3.1', title: "Juros simples e compostos", sub: "poupar constrói um ativo que rende",
    body: `
      <p class="lede">O dinheiro poupado é um <b>ativo</b> pessoal e pode render <b>juros</b>: um pagamento do banco ou da cooperativa de crédito pelo uso do dinheiro e uma fonte de renda presente ou futura.</p>
      <p>Os juros que um poupador ganha dependem da <b>taxa de juros</b>, do <b>valor poupado</b>, do <b>tipo de instrumento de poupança</b> (mais adiante neste capítulo) e das <b>condições da economia</b>, que levam as taxas para cima e para baixo.</p>
      <p>Os <b>juros simples</b> são pagos só sobre o principal: ${money(S.P)} a ${pc(S.r, 0)} rendem ${money(S.P * S.r)} por ano, ${money(M.SI_SIMPLE)} depois de ${S.years} anos.</p>
      <p>Os <b>juros compostos</b> são pagos sobre o saldo inteiro, incluindo os juros já ganhos. No primeiro ano ${money(S.P)} rendem ${money(S.P * S.r)}, chegando a ${m2(M.SI_Y1)}; no segundo rendem ${m2(M.SI_Y1 * S.r)}, chegando a ${m2(M.SI_Y2)}. Depois de ${S.years} anos:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>Em geral, <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>, em que <i>P</i> é o principal, <i>r</i> a taxa anual, <i>n</i> o número de vezes por ano em que os juros são capitalizados e <i>t</i> os anos. A faixa vermelha são os juros sobre juros: ${m2(M.SI_COMP - M.SI_SIMPLE)} no ano ${S.years}. O tempo faz a maior parte do trabalho, e por isso começar cedo importa.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "Simples contra composto",
  },
  {
    kicker: '3.1', title: "APR, APY e tempo", sub: "com que frequência os juros se capitalizam e quanto tempo o dinheiro leva para dobrar",
    body: `
      <p class="lede">A taxa de uma conta pode ser informada de duas maneiras. A <b>APR</b> (taxa percentual anual) é a taxa anual antes da capitalização. O <b>APY</b> (rendimento percentual anual) é o que o saldo realmente rende em um ano, incluindo a capitalização.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>Quanto mais vezes os juros se capitalizam, maior o APY para a mesma APR. Contas de poupança e CDs anunciam o APY, para que as ofertas possam ser comparadas diretamente; empréstimos e cartões de crédito são informados pela APR.</p>
      <p>A <b>regra dos 72</b> estima quanto tempo o dinheiro leva para dobrar: 72 dividido pela taxa anual em porcentagem. A figura faz crescer ${money(S.P)} a três taxas:</p>
      ${dblTable}
      <p>Dobrar a taxa reduz aproximadamente à metade o tempo para dobrar. Ao longo de uma vida de trabalho a diferença é grande: a ${pc(M.DBL[1], 0)} o dinheiro dobra cerca de quatro vezes em ${4 * M.DBL72[1]} anos, dezesseis vezes o valor inicial; a ${pc(M.DBL[0], 0)}, só duas.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "Dobrar a 3, 6 e 9 por cento",
  },
  {
    kicker: '3.1', title: "Incentivos para poupar", sub: "planos automáticos, planos de aposentadoria, contas de poupança para saúde",
    body: `
      <p class="lede">Programas podem tornar a poupança mais fácil ou mais barata.</p>
      <ul>
        <li>Os <b>planos de poupança automática</b> transferem um valor fixo da renda para a poupança a cada período de pagamento, antes que ele possa ser gasto.</li>
        <li>Os <b>planos de poupança para aposentadoria</b>, como um 401(k) do empregador ou uma IRA, permitem que as pessoas economizem impostos ao poupar para a aposentadoria. Muitos empregadores acrescentam uma <b>contribuição de contrapartida</b>.</li>
        <li>As <b>contas de poupança para saúde</b> (HSAs) permitem que as pessoas economizem impostos sobre o dinheiro reservado para despesas de saúde.</li>
      </ul>
      <p>Em um caso hipotético, um trabalhador coloca ${money(I.contrib)} de cada contracheque em um plano de aposentadoria antes dos impostos. O imposto de renda de ${pc(I.tax, 0)} não incide sobre esses ${money(I.contrib)}, então o salário líquido cai só ${money(M.INC_TAKE)}: ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}.</p>
      <p>O empregador faz a contrapartida de ${pc(I.match, 0)} da contribuição, ${money(M.INC_MATCH)}. Assim, ${money(M.INC_TOTAL)} vão para a poupança por ${money(M.INC_TAKE)} de salário líquido: quase ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} dólares poupados para cada dólar a que se renuncia.</p>
      <p>Uma contrapartida não aproveitada é dinheiro deixado na mesa, e por isso uma família com alguma folga no orçamento costuma contribuir pelo menos o suficiente para receber a contrapartida inteira.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "Uma contribuição de $200",
  },
  {
    kicker: '3.1', title: "Barreiras à poupança", sub: "renda, despesas e a mente",
    body: `
      <p class="lede">Algumas barreiras à poupança têm a ver com dinheiro: <b>renda irregular</b> (trabalho sazonal, trabalho por aplicativo, comissões) ou <b>despesas recorrentes que superam a renda</b>, que não deixam nada para poupar.</p>
      <p>Outras são psicológicas:</p>
      <ul>
        <li><b>Gratificação instantânea</b>: uma recompensa agora parece maior do que uma maior depois.</li>
        <li><b>Compra por impulso</b>: compras não planejadas que tiram espaço do plano.</li>
        <li><b>Inflação do estilo de vida</b>: os gastos sobem quando a renda sobe, e assim um aumento nunca vira poupança.</li>
      </ul>
      <p>A figura acompanha um trabalhador hipotético que ganha ${money(L.inc0)} por ano, com aumentos de ${pc(L.g, 0)} ao ano. Os gastos começam em ${money(L.spend0)}. Se os gastos acompanham a renda (vermelho), o trabalhador poupa ${money(L.inc0 - L.spend0)} no primeiro ano e ${money(M.LIFE_SAVED_A)} em ${L.years} anos. Se os gastos são mantidos em crescimento de ${pc(L.held, 0)} (azul), aproximadamente o ritmo dos preços, a maior parte de cada aumento é poupada: ${money(M.LIFE_SAVED_B)} nos mesmos ${L.years} anos.</p>
      <p>Automatizar a poupança, definir metas e esperar antes de compras não planejadas funcionam contra essas forças.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "Inflação do estilo de vida",
  },
  {
    kicker: '3.1', title: "Fatores PESTEL e poupança", sub: "a economia, a inflação, os impostos e a lei",
    body: `
      <p class="lede">Fatores fora da família mudam tanto quanto vale a pena poupar quanto a dificuldade de fazê-lo.</p>
      <p><b>Econômico.</b> A estabilidade e o desempenho da economia afetam a renda e o custo de vida. Em uma economia fraca as pessoas podem perder renda; em uma forte, o custo de vida pode subir. Qualquer um dos dois pode deixar menos para poupar depois das despesas necessárias.</p>
      <p>A <b>inflação</b>, um aumento nos preços de bens e serviços, corrói o <b>poder de compra</b> da poupança: os mesmos dólares compram menos depois. A figura mantém ${money(F.P)} em uma conta que paga ${pc(F.rate, 0)} enquanto os preços sobem ${pc(F.infl, 0)} ao ano. Depois de ${F.years} anos o saldo é ${money(M.INF_NOM)} (azul), mas compra o que ${money(M.INF_REAL)} compram hoje (vermelho). A perda esperada pode desestimular a poupança ou empurrar os poupadores para instrumentos que pagam mais.</p>
      <p><b>Político.</b> A política tributária do governo pode incentivar a poupança: as pessoas podem excluir da renda tributável o que depositam em contas designadas para aposentadoria, saúde, cuidado infantil ou outros fins.</p>
      <p><b>Legal.</b> Órgãos do governo regulam instituições financeiras como bancos comerciais e cooperativas de crédito, para proteger os consumidores e manter a estabilidade das instituições. A FDIC garante os depósitos em bancos, a NCUA os de cooperativas de crédito, e o Consumer Financial Protection Bureau faz cumprir a lei de finanças do consumidor.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "Dólares e o que eles compram",
  },
  {
    kicker: '3.1', title: "Um plano de poupança", sub: "quanto, para quê, até quando",
    body: `
      <p class="lede">Quanto um consumidor poupa depende das <b>metas</b> pessoais e financeiras e da <b>renda e das despesas</b> atuais. Pessoas com metas definidas, e menos barreiras, tendem a poupar mais.</p>
      <p>Um plano transforma uma meta em um valor mensal. Um poupador hipotético quer ${money(G.amt)} para a entrada de um carro em ${G.months} meses, em uma conta que paga ${pc(G.apr, 0)} de APR com capitalização mensal. Com juros de ${pc(G.apr, 0)} ÷ 12 por mês, o depósito mensal é</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>Os depósitos somam ${m2(M.GOAL_IN)} (azul); os juros acrescentam ${m2(M.GOAL_INT)} (vermelho). Sem juros seriam necessários ${m2(G.amt / G.months)} por mês. Um prazo curto deixa pouco para os juros fazerem: a maior parte de uma meta de curto prazo são os próprios depósitos do poupador.</p>
      <p>Um <b>fundo de emergência</b> costuma vir primeiro. Uma regra prática comum é de ${M.EMERG.lo} a ${M.EMERG.hi} meses de despesas essenciais: com ${money(M.EMERG.essentials)} por mês de essenciais, de ${money(M.EMERG.lo * M.EMERG.essentials)} a ${money(M.EMERG.hi * M.EMERG.essentials)}, guardados onde possam ser acessados com rapidez e segurança.</p>
      <p>Um plano então confere o orçamento: dá para tirar ${m2(M.GOAL_DEP)} por mês da renda depois das despesas? Se não, o valor da meta, a data ou os gastos precisam mudar.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "Depósitos rumo a uma meta",
  },
  {
    kicker: '3.1', title: "Instrumentos de poupança", sub: "contas de poupança, contas de mercado monetário e CDs",
    body: `
      <p class="lede">Os consumidores escolhem como e onde guardar a poupança conforme quanto poupam, suas metas, seu prazo, os fatores PESTEL e os benefícios e custos dos <b>instrumentos de poupança</b> que bancos e cooperativas de crédito oferecem.</p>
      <ul>
        <li>Uma <b>conta de poupança</b> é uma conta de depósito que em geral paga juros. Pode cobrar uma tarifa mensal.</li>
        <li>Uma <b>conta de mercado monetário</b> é parecida, mas pode exigir um depósito mínimo maior, cobrar tarifas mensais mais altas, pagar uma taxa maior e dar acesso mais fácil ao dinheiro.</li>
        <li>Um <b>certificado de depósito</b> (CD) em geral paga a taxa mais alta dos três e não cobra tarifa mensal, mas o dinheiro fica bloqueado por um prazo determinado, normalmente de um mês a cinco anos, e é comum um depósito mínimo maior.</li>
      </ul>
      <p>Condições hipotéticas em um banco:</p>
      ${vehTable}
      <p>A troca: juros mais altos vêm com mínimos mais altos ou menos acesso. Com ${money(M.VEH_BIG)}, o CD rende mais. Com ${money(M.VEH_SMALL)}, abaixo do mínimo do mercado monetário, suas tarifas superam seus juros, e a conta de poupança vence, a menos que o dinheiro possa ficar bloqueado.</p>
      <p>Os consumidores também ponderam risco, localização, conveniência e reputação. Os três são <b>segurados pelo governo federal</b>: se o banco quebrar, o depositante não perde o depósito, até ${money(M.FDIC.limit)} por depositante, por banco, por categoria de titularidade. Quem tem ${money(M.FDIC.bal)} em um único nome em um único banco tem ${money(M.FDIC_OVER)} sem seguro.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "Os juros de um ano, menos as tarifas",
  },
  {
    kicker: '3.1', title: "Conta corrente, aplicativos de pagamento e criptomoedas", sub: "onde fica o resto do dinheiro",
    body: `
      <p class="lede">O dinheiro que não é poupado pode ficar como <b>dinheiro em espécie</b> ou em uma <b>conta corrente</b>, uma conta de depósito que também é segurada pelo governo federal.</p>
      <p>As contas correntes são feitas para transações frequentes: depósitos, saques, compras no cartão de débito e pagamentos. Em geral pagam pouco ou nenhum juro e podem cobrar tarifas, como tarifas mensais de manutenção e <b>tarifas de cheque especial (overdraft)</b> por gastar mais que o saldo. Os consumidores escolhem uma pelas tarifas, pelo acesso (caixas eletrônicos, internet banking) e pela conveniência para os gastos do dia a dia.</p>
      <p>Algumas pessoas guardam a poupança em:</p>
      <ul>
        <li><b>contas de pagamento móvel</b>, que facilitam gastar o dinheiro;</li>
        <li><b>contas de criptomoedas</b>, que os usuários esperam que valorizem como ativo, embora o preço também possa cair bruscamente.</li>
      </ul>
      <p>A menos que sejam oferecidas por uma instituição financeira segurada, estas <b>não são seguradas pelo governo federal</b> e em geral não pagam juros.</p>
      <p>A figura mapeia onde o dinheiro pode ficar conforme a facilidade de acesso e os juros que paga: azul segurado, vermelho sem seguro. Nenhum instrumento é o melhor nos dois: quanto mais acesso, menos juros. Uma família costuma distribuir o dinheiro: conta corrente para gastar, uma conta de poupança para o fundo de emergência, CDs ou uma conta de mercado monetário para o dinheiro que não vai precisar logo.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "Acesso contra juros",
  },
  {
    kicker: '3.2', title: "Por que as pessoas tomam empréstimos e quem empresta", sub: "bancos, cooperativas de crédito e outros credores",
    body: `
      <p class="lede">Os consumidores costumam tomar empréstimos para comprar bens ou serviços que custam mais do que sua renda e poupança atuais: um carro, uma casa, a mensalidade da faculdade. Também podem tomar empréstimos para lidar com uma emergência, para manter a poupança intacta enquanto compram ou por conveniência.</p>
      <p>Os <b>bancos comerciais</b> e as <b>cooperativas de crédito</b> emprestam a consumidores, empresas, entidades sem fins lucrativos e governos com os depósitos que recebem dos poupadores. Na figura, os depósitos entram dos poupadores (azul) e saem como empréstimos aos tomadores (vermelho). Os tomadores pagam com juros; o banco paga aos poupadores uma taxa menor e fica com a diferença.</p>
      <p>Com ${money(M.BANK.amt)} de depósitos emprestados, um banco hipotético que paga ${pc(M.BANK.dep, 0)} e cobra ${pc(M.BANK.loan, 0)} paga aos poupadores ${money(M.BANK_PAYS)} por ano e recebe ${money(M.BANK_EARNS)}: um spread de ${money(M.BANK_SPREAD)} para cobrir seus custos, suas perdas com empréstimos não pagos e seu lucro.</p>
      <p>Outros credores:</p>
      <ul>
        <li><b>empresas de cartão de crédito</b>;</li>
        <li><b>lojas de varejo</b>, com cartões da loja e financiamento no caixa;</li>
        <li><b>credores hipotecários</b>, para casas;</li>
        <li><b>serviços financeiros alternativos</b>: empréstimos consignados de curto prazo (payday loans), serviços de desconto de cheques e restituições de imposto antecipadas, que adiantam dinheiro a um custo alto.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "Depósitos viram empréstimos",
  },
  {
    kicker: '3.2', title: "Dívida com e sem garantia", sub: "passivo, juros e garantia",
    body: `
      <p class="lede">Tomar empréstimo cria um <b>passivo</b> pessoal, ou dívida. O empréstimo deve ser pago com juros.</p>
      <p>A taxa de juros e as condições de pagamento variam conforme:</p>
      <ul>
        <li>o <b>credor</b>;</li>
        <li>o <b>tipo de empréstimo</b>;</li>
        <li>o <b>valor emprestado</b>;</li>
        <li>o <b>histórico de crédito</b> do tomador.</li>
      </ul>
      <p>Os empréstimos para coisas que podem servir de <b>garantia (collateral)</b>, como carros e casas, são <b>empréstimos com garantia</b>: se o tomador não paga, o credor pode ficar com o carro ou a casa. O credor corre menos risco, então os empréstimos com garantia costumam cobrir taxas menores do que os empréstimos gerais ao consumidor, que são <b>sem garantia</b>.</p>
      <p>APRs hipotéticas para um tomador com bom crédito:</p>
      ${kindTable}
      <p>Os mesmos ${money(M.KIND_PRINC)} custam ${money(M.kindInt(M.KINDS[0][1]))} por ano como financiamento imobiliário e ${money(M.kindInt(M.KINDS[3][1]))} como saldo de cartão de crédito. Essa diferença é o motivo de pagar uma compra grande com cartão e carregar o saldo ser uma das formas mais caras de tomar empréstimo.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "APR por tipo de empréstimo",
  },
  {
    kicker: '3.2', title: "Proteção ao consumidor", sub: "condições claras, cobrança justa, acesso igual",
    body: `
      <p class="lede">As leis de proteção ao consumidor exigem que os credores declarem as condições do crédito de forma clara e explícita, regulam como as dívidas são cobradas e proíbem o crédito discriminatório.</p>
      <ul>
        <li>O <b>Truth in Lending Act</b> (1968) exige que os credores informem o custo do crédito antes de o tomador assinar, em um quadro padrão. Para um financiamento de carro hipotético de ${money(LN.P)} a ${pc(LN.apr, 0)} por ${LN.n} meses, a figura o mostra: a <b>APR</b> de ${pc(LN.apr, 2)}, o <b>encargo financeiro</b> de ${m2(M.LOAN_INT)}, o <b>valor financiado</b> de ${m2(LN.P)} e o <b>total dos pagamentos</b> de ${m2(M.LOAN_TOTAL)}.</li>
        <li>O <b>Fair Debt Collection Practices Act</b> (1977) limita o que os cobradores de dívidas podem fazer: sem assédio, ameaças ou declarações falsas, e sem ligações em horários inadequados.</li>
        <li>O <b>Equal Credit Opportunity Act</b> (1974, ampliado em 1976) proíbe os credores de discriminar por raça, cor, religião, origem nacional, sexo, estado civil ou idade, ou porque a renda vem de assistência pública.</li>
      </ul>
      <p>A divulgação torna as ofertas comparáveis: dois empréstimos do mesmo valor podem ser colocados lado a lado por suas APRs e encargos financeiros, sejam quais forem suas tarifas e condições.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "O quadro Truth in Lending",
  },
  {
    kicker: '3.2', title: "Capacidade de crédito", sub: "como um credor avalia o risco de inadimplência",
    body: `
      <p class="lede">O credor corre o risco de o tomador <b>entrar em inadimplência (default)</b>: não pagar o empréstimo. Por isso os credores preferem emprestar a pessoas que representam menos risco: pouca dívida existente, renda e poupança altas e um histórico de pagar empréstimos em dia.</p>
      <p>Para avaliar a <b>capacidade de crédito</b> de um tomador, os credores coletam informações sobre renda, poupança e dívidas existentes e leem o <b>relatório de crédito</b> do tomador, o registro do uso passado de crédito.</p>
      <p>Uma medida é a <b>razão dívida/renda</b>: pagamentos mensais de dívidas sobre a renda mensal bruta. Um tomador que paga ${money(M.DTI.debt)} por mês em dívidas com ${money(M.DTI.gross)} por mês de renda tem uma razão de ${pc(M.DTI_R, 0)}. Quanto menor, mais espaço o tomador tem para assumir uma nova parcela.</p>
      <p>Os credores dispostos a emprestar a tomadores de maior risco cobram taxas maiores. A figura mostra taxas hipotéticas de financiamento de veículo nas faixas de pontuação FICO:</p>
      ${tierTable}
      <p>Os serviços financeiros alternativos emprestam aos tomadores mais arriscados, ao custo mais alto. Um empréstimo de curto prazo (payday loan) com tarifa de ${money(M.PAYDAY.fee)} para cada ${money(M.PAYDAY.per)} emprestados por ${M.PAYDAY.days} dias custa uma APR de ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "Uma pontuação melhor, uma taxa menor",
  },
  {
    kicker: '3.2', title: "Relatórios e pontuações de crédito", sub: "o que os birôs registram e quem vê",
    body: `
      <p class="lede">Os <b>birôs de crédito</b> (agências de informações de crédito) criam os relatórios de crédito. Os três birôs nacionais são Equifax, Experian e TransUnion.</p>
      <p>Eles coletam informações toda vez que um consumidor lida com uma instituição financeira: abrir uma conta, tomar um empréstimo bancário, pedir um cartão de crédito, fazer um pagamento (ou deixar de fazer). Um relatório lista as contas do consumidor, saldos, limites de crédito, histórico de pagamentos e pedidos recentes de crédito.</p>
      <p>Um relatório inclui, ou serve de base para, uma <b>pontuação de crédito</b> que resume o uso passado de crédito do consumidor. A mais usada, a pontuação FICO, vai de 300 a 850. Os pesos gerais da FICO para seus cinco fatores:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“Valores devidos” inclui a <b>utilização de crédito</b>: saldos sobre limites de crédito. Um saldo de ${money(M.UTIL.bal)} em um limite de ${money(M.UTIL.limit)} é utilização de ${pc(M.UTIL_R, 0)}; reduzi-lo diminui a razão e tende a elevar a pontuação.</p>
      <p>Os relatórios podem ser compartilhados com possíveis <b>credores</b>, <b>empregadores</b>, <b>locadores</b>, <b>seguradoras</b> e <b>órgãos do governo</b>. Os consumidores podem obter seus próprios relatórios grátis de cada birô, até uma vez por semana, em AnnualCreditReport.com e contestar erros neles.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "O que compõe uma pontuação FICO",
  },
  {
    kicker: '3.2', title: "Prestações de um empréstimo", sub: "amortização e o peso da dívida",
    body: `
      <p class="lede">Um empréstimo <b>amortizado</b> é pago em parcelas mensais iguais. Cada parcela cobre primeiro os juros do mês sobre o saldo ainda devido; o restante abate o principal.</p>
      <div class="eq">parcela = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>com <i>P</i> o valor emprestado, <i>i</i> a APR ÷ 12 e <i>n</i> o número de meses. Para ${money(LN.P)} a ${pc(LN.apr, 0)} em ${LN.n} meses, a parcela é ${m2(M.LOAN_PAY)}. Os juros do primeiro mês são ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}, então só ${m2(M.LOAN_FIRST.prin)} reduzem o saldo; na última parcela, os juros são ${m2(M.LOAN_LAST.int)}. No total o tomador paga ${m2(M.LOAN_TOTAL)}, dos quais ${m2(M.LOAN_INT)} são juros.</p>
      <p><b>Dívidas maiores e taxas mais altas exigem parcelas mensais maiores</b>: com o dobro do empréstimo, ${m2(M.LOAN_X2)} por mês; o mesmo empréstimo a ${pc(M.LOAN_HI.apr, 0)}, ${m2(M.LOAN_HI.pay)}. Um prazo mais longo reduz a parcela, mas aumenta o total de juros:</p>
      ${termTable}
      <p>Níveis altos de dívida prejudicam as finanças de uma família: as parcelas tiram renda que poderia ser poupada ou gasta em outras despesas. Os tomadores podem ter dificuldade para pagar quando perdem renda ou quando as parcelas são mais do que podem pagar.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "Cada parcela e o saldo",
  },
  {
    kicker: '3.2', title: "Cartões de crédito", sub: "pagamentos mínimos e pagar primeiro a dívida de taxa alta",
    body: `
      <p class="lede">Um cartão de crédito é um empréstimo rotativo: o titular pode tomar emprestado até um limite, pagar e tomar emprestado de novo. Um saldo levado além do vencimento paga juros, em geral a uma taxa alta e sem garantia.</p>
      <p>O cartão pede apenas um <b>pagamento mínimo</b>. Para um saldo hipotético de ${money(C.B)} a ${pc(C.apr, 0)} de APR (${pc(M.CARD_I, 0)} ao mês), com um mínimo de ${pc(C.minPct, 0)} do saldo ou ${money(C.floor)}, o que for maior, e sem novas compras:</p>
      ${cardTable}
      <p>Os juros do primeiro mês são ${money(M.CARD_INT1)}, então a maior parte de um mínimo de ${m2(M.CARD_M1)} vai para juros, e, conforme o saldo cai, o mínimo também cai. Pagar ${money(C.fixed)} por mês quita a dívida em ${M.CARD_FIX.months} meses e economiza ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} em juros.</p>
      <p>Os tomadores administram o impacto da dívida mantendo uma pontuação de crédito alta, buscando condições melhores e <b>quitando dívidas de juros altos</b>, como saldos de cartão de crédito, <b>o mais rápido possível</b>. Com várias dívidas, colocar o dinheiro extra primeiro na taxa mais alta (o método da <b>avalanche</b>) custa menos juros.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "O mínimo contra $150 por mês",
  },
  {
    kicker: '3.2', title: "Condições melhores e uma saída", sub: "pontuações de crédito, entradas, renegociação de dívidas",
    body: `
      <p class="lede">Um consumidor pode melhorar a pontuação de crédito <b>pagando as contas em dia</b>, <b>quitando as dívidas existentes</b> e <b>usando pouco os cartões de crédito</b>.</p>
      <p>Condições melhores (taxas e tarifas menores) vêm de uma pontuação melhor, de <b>comparar ofertas</b> de vários credores e de uma <b>entrada</b> em uma compra grande como um carro ou uma casa: renda ou poupança paga sobre o preço, de modo que se toma menos emprestado e o credor corre menos risco. Um carro hipotético de ${money(M.CAR.price)} em ${M.CAR.n} meses:</p>
      ${carTable}
      <p>Uma pontuação melhor economiza ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} em juros; uma entrada de ${pc(M.CAR.down, 0)} além disso economiza mais ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)} e reduz a parcela em ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} por mês.</p>
      <p>Uma dívida impossível de administrar tem consequências: multas por atraso, cobranças, pontuação em queda e bens apreendidos, como um carro retomado. Os tomadores podem buscar <b>ajuda para administrar a dívida</b>, por exemplo de um consultor de crédito sem fins lucrativos que organiza um único pagamento mensal, às vezes com taxas menores.</p>
      <p>Como último recurso, a <b>falência</b> é um processo legal que elimina algumas dívidas e define um plano de pagamento para outras: o Chapter 7 vende alguns ativos e perdoa a maior parte das dívidas restantes; o Chapter 13 define um plano de pagamento de três a cinco anos. Algumas dívidas, como a maioria dos financiamentos estudantis e a pensão alimentícia, em geral sobrevivem a ela, e uma falência pode permanecer em um relatório de crédito por até dez anos.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "O custo de um carro",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `${money(M.OPEN.d)} depositados todo mês: ${money(M.OPEN.d * 12)} por ano. Cada barra é o saldo no fim de um trecho de ${M.OPEN.step} anos, com os depósitos em azul.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["depositado até agora", money(M.openIn(y))]]; } },
  interest: { text: "Juros: pagos sobre os depósitos e sobre os juros já ganhos. Depois de cerca de 25 anos superam os depósitos.", facts: s => { const y = yrOf(s, M.OPEN.years); return [["juros até agora", money(M.openBal(y) - M.openIn(y))], [`após ${M.OPEN.years} anos`, money(M.OPEN_INT)]]; } },
  balance: { text: `O saldo: depósitos mais juros, a ${pc(M.OPEN.apr, 0)} de APR com capitalização mensal.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`após ${M.OPEN.years} anos`, money(M.OPEN_END)]]; } },
  pay: { text: "Pagamento líquido: o que sobra dos ganhos depois dos impostos e de outras deduções.", facts: () => [["por mês", money(P.net)]] },
  spend: { text: "Gastos com necessidades e desejos. Tudo o que não é gasto pode ser poupado.", facts: () => [["por mês", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "A parte do pagamento de cada mês reservada, dividida entre três metas.", facts: () => [["por mês", money(M.SAVE)], ["parcela do pagamento líquido", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `Poupança rumo a ${n}, crescendo mês a mês. O copo é um ano de poupança.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["por mês", money(a)], ["poupado até agora", money(a * m)], [`depois de ${P.months} meses`, money(a * P.months)]]; } }])),
  simple: { text: `Juros simples: ${pc(S.r, 0)} do ${money(S.P)} original a cada ano, nunca dos juros.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `Juros compostos: ${pc(S.r, 0)} do saldo inteiro a cada ano, incluindo os juros.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "Juros ganhos sobre juros anteriores: a diferença entre composto e simples.", facts: s => { const y = yrOf(s, S.years); return [["lacuna atual", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`no ano ${S.years}`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} crescendo a ${pc(r, 0)} ao ano, com capitalização anual.`, facts: () => [["regra dos 72", `${M.DBL72[i]} years`], ["tempo exato para dobrar", `${M.dblExact(r).toFixed(2)} years`], ["depois de 24 anos", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "O dinheiro do próprio trabalhador: a contribuição menos o imposto de renda que ela economiza. É o quanto o salário líquido cai.", facts: () => [['contribution', money(I.contrib)], ["o salário líquido cai", money(M.INC_TAKE)]] },
  taxsave: { text: `Imposto de renda não pago: a contribuição fica fora da renda tributável, a uma alíquota de ${pc(I.tax, 0)}.`, facts: () => [["imposto economizado", money(M.INC_TAXSAVE)]] },
  match: { text: `A contribuição de contrapartida do empregador: ${pc(I.match, 0)} do que o trabalhador deposita.`, facts: () => [['match', money(M.INC_MATCH)], ["total poupado", money(M.INC_TOTAL)], ["poupado por $1 a que se renuncia", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `Renda: ${money(L.inc0)} por ano, subindo ${pc(L.g, 0)} ao ano.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "Gastos que sobem a cada aumento: inflação do estilo de vida. A faixa vermelha é o que é poupado.", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["poupança deste ano", money(M.lifeInc(y) - M.lifeA(y))], [`poupado em ${L.years} anos`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `Gastos mantidos em crescimento de ${pc(L.held, 0)}. A faixa azul é o que os aumentos acrescentam à poupança.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["poupança deste ano", money(M.lifeInc(y) - M.lifeB(y))], [`poupado em ${L.years} anos`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `O saldo em dólares: ${money(F.P)} rendendo ${pc(F.rate, 0)} ao ano.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `O que o saldo compra, em dólares de hoje, com os preços subindo ${pc(F.infl, 0)} ao ano.`, facts: s => { const y = yrOf(s, F.years); return [["poder de compra", money(M.infReal(y))], [`após ${F.years} anos`, money(M.INF_REAL)]]; } },
  lost: { text: "Poder de compra perdido: os preços sobem mais rápido que os juros ganhos.", facts: s => { const y = yrOf(s, F.years); return [["perdido até agora", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "Os próprios depósitos do poupador, um por mês.", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["depositado até agora", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `Juros de ${pc(G.apr, 0)} de APR, com capitalização mensal, sobre o saldo.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["juros até agora", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`depois de ${G.months} meses`, m2(M.GOAL_INT)]]; } },
  goal: { text: "A meta: a entrada de um carro.", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["depósito necessário", `${m2(M.GOAL_DEP)} por mês`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `Um ${v.name}: os juros de um ano menos as tarifas, sobre ${money(M.VEH_BIG)} e sobre ${money(M.VEH_SMALL)}.`, facts: () => [['APY', pc(v.apy, 2)], ["mínimo para abrir", money(v.min)], ["tarifa mensal", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `Depósitos segurados pelo governo federal: uma conta corrente, conta de poupança, conta de mercado monetário ou CD em um banco ou cooperativa de crédito segurados, até ${money(M.FDIC.limit)} por depositante, por instituição, por categoria de titularidade.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "Não segurados pelo governo federal, e em geral sem pagar juros: dinheiro em espécie, saldos em contas de pagamento móvel e criptomoedas, a menos que mantidos em uma instituição segurada.", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "sem seguro"]) },
  savers: { text: "Os poupadores depositam dinheiro e recebem juros por ele.", facts: () => [["taxa paga", pc(M.BANK.dep, 0)], [`um ano sobre ${money(M.BANK.amt)}`, money(M.BANK_PAYS)]] },
  borrowers: { text: "Os tomadores recebem empréstimos e os pagam com juros.", facts: () => [["taxa cobrada", pc(M.BANK.loan, 0)], [`um ano sobre ${money(M.BANK.amt)}`, money(M.BANK_EARNS)]] },
  bank: { text: "Um banco ou cooperativa de crédito empresta os depósitos que recebe. O spread entre as taxas cobre seus custos, perdas e lucro.", facts: () => [['spread', money(M.BANK_SPREAD)], ["sobre depósitos de", money(M.BANK.amt)]] },
  others: { text: "Outros credores: empresas de cartão de crédito, lojas de varejo, credores hipotecários e serviços financeiros alternativos (payday loans, desconto de cheques, restituições de imposto antecipadas), em cinza.", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "Empréstimos com garantia, lastreados por um bem: o credor pode ficar com a casa ou o carro se o empréstimo não for pago.", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "Empréstimos sem garantia, lastreados apenas pela promessa do tomador, e por isso cobram mais.", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "Taxa percentual anual: o custo do crédito como taxa anual, incluindo as tarifas. O valor pelo qual comparar ofertas.", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "Encargo financeiro: o valor em dólares que o crédito custará, todos os juros e tarifas.", facts: () => [["encargo financeiro", m2(M.LOAN_INT)]] },
  financed: { text: "Valor financiado: o crédito realmente concedido.", facts: () => [["valor financiado", m2(LN.P)]] },
  totalpay: { text: "Total dos pagamentos: o que o tomador terá pago depois de cada parcela programada.", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "Leis federais de crédito ao consumidor: o Truth in Lending Act (1968), o Equal Credit Opportunity Act (1974) e o Fair Debt Collection Practices Act (1977).", facts: () => [["divulgar as condições", "Truth in Lending Act"], ["cobrar de forma justa", "Fair Debt Collection Practices Act"], ["sem discriminação", "Equal Credit Opportunity Act"]] },
  tiers: { text: "APRs hipotéticas de financiamento de veículo nas cinco faixas de pontuação FICO: quanto mais arriscado o tomador, maior a taxa.", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "Um tomador subindo pelas faixas de pontuação.", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["APR oferecida", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["se as contas passadas foram pagas em dia; pagamentos atrasados, cobranças e falências pesam contra", "quanto se deve e quanto do crédito disponível é usado", "há quanto tempo as contas estão abertas", "quantas contas foram abertas ou solicitadas recentemente", "a variedade de crédito: cartões, financiamentos parcelados, um financiamento imobiliário"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "A parte de cada parcela que reduz o saldo. Pequena no início, cresce à medida que os juros diminuem.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `Juros: a APR ÷ 12 sobre o saldo ainda devido, ${pc(M.LOAN_I, 3)} por mês.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["no total", m2(M.LOAN_INT)]]; } },
  lbal: { text: "O saldo devido, caindo devagar no início e mais rápido conforme mais de cada parcela vai para o principal.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["depois do mês", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `Pagando só o mínimo: ${pc(C.minPct, 0)} do saldo, pelo menos ${money(C.floor)}. Conforme o saldo cai, a parcela também cai.`, facts: () => [['months', `${M.CARD_MIN.months}`], ["juros totais", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `Pagando ${money(C.fixed)} todo mês.`, facts: () => [['months', `${M.CARD_FIX.months}`], ["juros totais", m2(M.CARD_FIX.interest)]] },
  down: { text: "Uma entrada com a poupança: menos para tomar emprestado e menos juros.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "O valor emprestado: o preço menos a entrada.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `Os juros pagos em ${M.CAR.n} meses.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};

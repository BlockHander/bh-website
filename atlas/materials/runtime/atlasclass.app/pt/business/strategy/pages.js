// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["custo das mercadorias vendidas (CMV)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>lucro bruto</b>", usd(F0.gp), usd(F1.gp)],
  ["margem de lucro bruto", pc(F0.gpm), pc(F1.gpm)],
  ["despesas operacionais", usd(F0.opex), usd(F1.opex)],
  ["<b>lucro operacional</b>", usd(F0.op), usd(F1.op)],
  ["margem de lucro operacional", pc(F0.opm), pc(F1.opm)],
  ["fluxo de caixa (variação do caixa)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "este ano", "ano passado", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "como o pagamento é definido", `pagamento com ${M.CROSS} unidades`], [
  ["salário por hora", `$${M.PAY.wage} por hora × ${M.PAY.hours} horas`, usd(M.payHourly())],
  ["salário anual", `${usd(M.PAY.salary)} por ano ÷ ${M.PAY.weeks} semanas`, usd(M.paySalary())],
  ["pagamento por peça", `$${M.PAY.piece} por unidade produzida`, usd(M.payPiece(M.CROSS))],
  ['commission', `$${M.PAY.base} de base + $${M.PAY.comm} por unidade vendida`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "um ano"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>remuneração total</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "custo do investimento", "lucro adicional por ano", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A: cafeteria", "B: aplicativo"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>total ponderado</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "forte quando", "fraca quando"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>interno</b>", `<b>Forças</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>Fraquezas</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>externo</b>", `<b>Oportunidades</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>Ameaças</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Gestão e estratégia", sub: "liderar, medir, decidir",
    body: `
      <p class="lede">Lançar um negócio é só o começo. Depois que ele está funcionando, seus líderes precisam geri-lo: organizar as pessoas que fazem o trabalho, medir como ele vai e decidir para onde levá-lo em seguida.</p>
      <p>Este capítulo acompanha uma empresa por tudo isso: ${M.BIZ}, uma torrefadora regional hipotética com ${M.CAFES} cafeterias e uma linha de café entregue em escritórios. A figura mostra o ciclo que todo gestor percorre, do planejamento à avaliação e de volta ao planejamento.</p>
      <p>O capítulo tem quatro partes, na ordem do curso AP: como os gestores lideram, contratam, remuneram e retêm funcionários (4.1); como os indicadores-chave de desempenho e os parâmetros de referência mostram se uma empresa está no caminho certo (4.2); como se escolhe uma estratégia e se toma uma decisão com o modelo PACED (4.3); e duas estruturas para avaliar um mercado e o lugar de uma empresa nele, as Cinco Forças de Porter e a análise SWOT (4.4).</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "O ciclo da gestão",
  },
  {
    kicker: '4.1', title: "A função da gestão", sub: "planejar, organizar, liderar, avaliar",
    body: `
      <p class="lede"><b>Gestão</b> é o processo de planejar, organizar, liderar e avaliar como uma empresa usa seus <b>recursos humanos, financeiros e físicos</b> para atingir suas metas e objetivos.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. Na ${M.BIZ}: ${f.eg}.</li>`).join('')}</ul>
      <p>A gestão não é tarefa de uma só pessoa. Inclui as decisões, ações e liderança de gestores de <b>todos os níveis</b>: os executivos que definem o rumo de toda a empresa, os gerentes que comandam seus departamentos e os supervisores que dirigem o trabalho do dia a dia.</p>
      <p>Os gestores que lideram <b>departamentos especializados</b> (operações, marketing, finanças, recursos humanos) coordenam o trabalho de seus funcionários para que continue alinhado à <b>visão e à missão</b> da empresa. Na figura, uma diretriz desce por um departamento em vermelho e um relatório sobe em azul, sob a missão a que todos os departamentos servem.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "Um organograma",
  },
  {
    kicker: '4.1', title: "Liderança e comunicação", sub: "equipes, conflitos, motivação, feedback",
    body: `
      <p class="lede">Líderes e gestores passam boa parte do tempo conversando com outras pessoas: ${M.STAKE.slice(0, -1).join(', ')} e ${M.STAKE.at(-1)}. Por isso o mundo dos negócios valoriza habilidades de liderança e comunicação.</p>
      <p>As principais <b>habilidades de liderança</b> incluem:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>A motivação importa porque <b>funcionários motivados</b> são mais produtivos, têm mais probabilidade de ficar e de construir relacionamentos sólidos com clientes, colegas e equipes. Tudo isso aparece no desempenho da empresa.</p>
      <p>As principais <b>habilidades de comunicação</b>, tanto para líderes e gestores quanto para funcionários, incluem ${M.TALK_SKILLS.slice(0, -1).join(', ')} e ${M.TALK_SKILLS.at(-1)}. Na figura, o gestor envia uma mensagem a cada parte interessada, uma de cada vez (vermelho), e recebe o feedback de volta (azul): a comunicação vai nos dois sentidos.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "Um gestor e as partes interessadas",
  },
  {
    kicker: '4.1', title: "Contratar por competências essenciais", sub: "quem faz o trabalho e como aprende",
    body: `
      <p class="lede">Líderes e gestores contratam funcionários para fazer o <b>trabalho do dia a dia</b> de uma empresa: produzir e fornecer seus produtos, fazer marketing para os clientes, realizar vendas e gerir suas finanças.</p>
      <p>Como as tarefas diferem, uma empresa precisa de funcionários com uma <b>variedade de competências essenciais</b>, experiências e formações. A ${M.BIZ} precisa de torradores que controlem a qualidade, baristas que saibam atender, um representante de vendas que saiba negociar com escritórios. Algumas tarefas podem ser <b>terceirizadas</b> para outras empresas, sobretudo as que estão fora das competências essenciais ou das atividades operacionais da empresa: na figura, a folha de pagamento e as entregas ficam fora das paredes.</p>
      <p>Contratar ou desenvolver funcionários qualificados é essencial para a <b>viabilidade</b>. Funcionários sem habilidades ou treinamento podem fazer produtos defeituosos ou prestar um mau atendimento, e a empresa pode perder clientes, reputação de marca e receita. Algumas habilidades são raras ou exigem muito treinamento, por isso são difíceis de contratar.</p>
      <p>O treinamento pode vir de ${M.TRAINING.slice(0, -1).join(', ')} ou de ${M.TRAINING.at(-1)}.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "O trabalho, dentro e fora",
  },
  {
    kicker: '4.1', title: "Remunerar funcionários", sub: "regimes de trabalho e esquemas de remuneração",
    body: `
      <p class="lede">As empresas contratam alguns funcionários em <b>período integral</b> e outros em <b>meio período</b>, como funcionários <b>temporários</b> ou por <b>contrato</b>, e os pagam de formas diferentes.</p>
      ${payTable}
      <p>A figura traça uma semana hipotética. O pagamento por hora e o salário não mudam com a produção; o pagamento <b>por peça</b> (um valor fixo por unidade produzida) e a <b>comissão</b> (uma parcela do que o funcionário vende) sobem com ela, por isso recompensam o esforço, mas pagam pouco numa semana fraca. Com esses números, o pagamento por hora, por peça e por comissão pagam todos ${usd(M.payHourly())} com ${M.CROSS} unidades. A <b>participação nos lucros</b> paga aos funcionários uma parte do lucro da empresa: ${pc(M.SHARE.pct)} dos ${usd(F1.op)} de lucro operacional da ${M.BIZ}, divididos entre ${M.SHARE.staff} funcionários, dariam ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)} para cada um.</p>
      <p>O esquema que uma empresa usa depende do setor, do cargo, das regras legais (o salário mínimo federal é de $${M.MIN_WAGE.toFixed(2)} por hora desde 2009; muitos estados fixam valores mais altos) e de quanto ela precisa <b>superar a oferta dos rivais</b> para atrair bons funcionários. Em geral, os empregadores definem a remuneração ponderando <b>educação, habilidades e produtividade</b>.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "Pagamento semanal em relação à produção",
  },
  {
    kicker: '4.1', title: "Benefícios e retenção", sub: "remuneração total e por que reter pessoas compensa",
    body: `
      <p class="lede">A remuneração é mais que um salário. Pode incluir <b>benefícios</b>: contribuições para plano de saúde, planos de poupança para aposentadoria e de poupança para saúde, seguro por invalidez, reembolso de estudos e folgas remuneradas.</p>
      ${compTable}
      <p>Para este gerente de loja hipotético, os benefícios somam ${usd(M.BENEFITS)} a um salário de ${usd(M.COMP[0].v)}, mais ${M.PTO_DAYS} dias de folga remunerada.</p>
      <p>As empresas usam <b>incentivos</b> como aumentos, promoções e bônus para motivar e reter funcionários, porque manter um bom funcionário costuma custar menos que recrutar e treinar um novo. Na figura, substituir um gerente custa ${usd(M.REPLACE_TOTAL)} (${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}), enquanto um aumento de ${M.KEEP[0].k.match(/\d+%/)[0]} e um bônus custam ${usd(M.KEEP_TOTAL)}.</p>
      <p>Nem toda recompensa é dinheiro. As empresas também motivam e retêm funcionários com ${M.INTANGIBLE.slice(0, -1).join(', ')} e ${M.INTANGIBLE.at(-1)}.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "Remuneração total; substituir ou manter",
  },
  {
    kicker: '4.2', title: "Indicadores-chave de desempenho", sub: "dados que medem o progresso rumo às metas",
    body: `
      <p class="lede">Um <b>indicador-chave de desempenho</b> (KPI) é um dado usado para medir o desempenho de uma empresa: seu progresso rumo às metas de curto e longo prazo e o quanto sua estratégia está funcionando.</p>
      <p>Os gestores escolhem KPIs ligados à sua <b>missão e metas</b>, à <b>rentabilidade</b> e a se manter <b>competitiva e viável</b> a longo prazo. Por isso os KPIs variam de empresa para empresa e de setor para setor: uma torrefadora de café acompanha xícaras e entregas; uma empresa de software, assinantes e tempo fora do ar.</p>
      <p>A figura é o painel da ${M.BIZ}: um KPI para cada tipo de meta, em relação ao objetivo. Os medidores azuis atingem a meta; os vermelhos ficam abaixo.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>Um KPI só é útil se for medido sempre da mesma forma e alguém agir a partir dele: uma meta não atingida é uma pergunta para a gestão, não apenas um número.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "Um painel de KPIs",
  },
  {
    kicker: '4.2', title: "KPIs financeiros", sub: "receita, margens, fluxo de caixa",
    body: `
      <p class="lede">As empresas monitoram sua <b>saúde financeira</b> com KPIs como receita, custo das mercadorias vendidas (CMV), lucro bruto e margem de lucro bruto, despesas operacionais, lucro operacional e margem de lucro operacional, e fluxo de caixa.</p>
      ${finTable}
      <p><b>Lucro bruto</b> = receita − CMV; a <b>margem de lucro bruto</b> o divide pela receita: ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. O <b>lucro operacional</b> também subtrai as despesas operacionais (salários, aluguel, marketing): ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}, uma <b>margem de lucro operacional</b> de ${pc(F1.opm)}.</p>
      <p>As duas margens subiram este ano, então cada dólar de vendas deixou mais lucro. Mas o <b>fluxo de caixa</b> ficou negativo, porque a ${M.BIZ} pagou ${usd(M.ROASTER)} em dinheiro por um segundo torrador. Uma empresa lucrativa ainda pode ficar sem caixa, e é por isso que os gestores acompanham os dois.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "Dois anos de receita, divididos",
  },
  {
    kicker: '4.2', title: "KPIs de clientes e operações", sub: "custo de aquisição, valor vitalício, entrega no prazo",
    body: `
      <p class="lede">As empresas medem o progresso rumo às metas de <b>marketing e vendas</b> com KPIs como custo de aquisição de clientes, valor vitalício do cliente, índices de satisfação, retenção, vendas totais e participação de mercado.</p>
      <ul>
        <li><b>Custo de aquisição de clientes</b> (CAC): gasto de marketing ÷ novos clientes = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>Valor vitalício do cliente</b> (CLV): quanto se espera que um cliente gaste ao longo do relacionamento, $${M.CUST.order} por pedido × ${M.CUST.visits} pedidos por ano × ${M.CUST.years} anos = ${usd(M.CLV)}. Um CLV muito acima do CAC significa que vale a pena conquistar cada novo cliente.</li>
        <li><b>Retenção</b>: ${M.CUST.kept} de ${M.CUST.start.toLocaleString('en-US')} membros do programa de fidelidade ainda comprando um ano depois, ${pc(M.RETAIN)}; <b>satisfação</b> ${M.CUST.sat.toFixed(1)} de 5.</li>
        <li><b>Participação de mercado</b>: ${usd(F1.rev)} de um mercado local de ${usd(M.MKT.size)}, ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p>As metas de <b>operações</b> têm seus próprios KPIs: <b>custo por unidade</b> (CMV ÷ xícaras = ${M.usd2(M.UNIT_COST)} por xícara), <b>custo de entrega</b> (${M.usd2(M.DELIV_EACH)} por entrega), <b>precisão dos pedidos</b> (${M.OPS.right.toLocaleString('en-US')} de ${M.OPS.orders.toLocaleString('en-US')} corretos, ${pc(M.ACCURACY)}) e o <b>percentual de entregas no prazo</b> (${pc(M.ON_TIME)}: na figura, ${M.LATE} de cada ${M.GRID} atrasam).</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "O custo e o valor de um cliente; cinquenta entregas",
  },
  {
    kicker: '4.2', title: "Parâmetros de referência", sub: "em relação ao passado, em relação ao setor",
    body: `
      <p class="lede">Um <b>parâmetro de referência</b> (benchmark) é um ponto usado para comparar dados com um padrão. Pode ser <b>interno</b>, vindo do histórico da própria empresa, ou <b>externo</b>, vindo dos padrões do setor.</p>
      ${benchTable}
      <p>As empresas comparam os KPIs com parâmetros de referência para julgar o desempenho em relação a um padrão conhecido, e os dois tipos podem discordar. A margem bruta da ${M.BIZ} superou a do ano passado (${pc(F0.gpm)}), mas fica abaixo da do setor, ${pc(M.BENCH[0].ind)}; seu índice de entregas no prazo caiu em relação ao ano passado, mas ainda supera o do setor. Na figura, a marca de tinta é o ano passado, a marca azul é o setor, e uma barra vermelha está abaixo do parâmetro do setor.</p>
      <p>A direção importa: para a maioria dos KPIs, quanto maior, melhor, mas para um custo como o de aquisição de clientes, quanto menor, melhor; assim, ${usd(M.CAC)} contra ${usd(M.BENCH[3].ind)} no setor é um bom resultado, mesmo tendo subido de ${usd(M.BENCH[3].last)}.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "Quatro KPIs em relação a dois parâmetros",
  },
  {
    kicker: '4.3', title: "Estratégia e táticas", sub: "um plano para atingir uma meta",
    body: `
      <p class="lede">Uma <b>estratégia</b> é um plano ou abordagem para atingir uma meta. A estratégia empresarial descreve como uma empresa atingirá metas como <b>vantagem competitiva</b>, cumprir sua missão, aumentar a receita, reduzir custos ou aumentar o lucro.</p>
      <p>As empresas seguem estratégias diferentes porque diferem em suas capacidades, em seu cenário competitivo e em seu setor. A meta da ${M.BIZ} é elevar sua margem de lucro operacional de ${pc(M.GOAL.from)} para ${pc(M.GOAL.to)} em ${M.GOAL.years} anos; sua estratégia é ${M.STRAT}.</p>
      <p>Uma estratégia clara permite à empresa <b>mobilizar e alinhar seus recursos</b> em torno de uma meta ou desafio, o que torna o sucesso mais provável. A estratégia então orienta as decisões e a escolha das <b>táticas</b>, as ações que a fazem avançar:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Para definir uma estratégia, julgar se ela está funcionando e mudá-la, as empresas identificam, reúnem e acompanham <b>dados</b> sobre ${M.DATA.slice(0, -1).join(', ')} e ${M.DATA.at(-1)}. Na figura, os resultados voltam de cada tática, passando pelos dados, até a estratégia.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "Meta, estratégia, táticas, dados",
  },
  {
    kicker: '4.3', title: "O modelo PACED", sub: "uma forma deliberativa de decidir",
    body: `
      <p class="lede">Gestores, e também pessoas em geral, costumam usar um <b>processo deliberativo</b> para grandes decisões: definir o problema, desenvolver alternativas, estabelecer critérios e avaliar as alternativas para decidir a melhor. O <b>modelo PACED</b> dá nome às suas cinco etapas.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>A ordem importa. Definir os <b>critérios antes</b> de avaliar impede que o gestor escolha primeiro e procure razões depois, e listar pelo menos duas <b>alternativas</b> reais evita que a decisão seja um sim ou não para a primeira ideia.</p>
      <p>A questão de Decisão Empresarial da prova do AP segue as mesmas etapas: apresenta uma empresa, um problema ou oportunidade e duas alternativas, e pede critérios, uma comparação com evidências e uma recomendação.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "Problema, alternativas, critérios, avaliação, decisão",
  },
  {
    kicker: '4.3', title: "Critérios de decisão e ROI", sub: "custos e benefícios quantificáveis e intangíveis",
    body: `
      <p class="lede"><b>Critérios de decisão</b> são os principais custos e benefícios avaliados em uma decisão. Alguns são <b>quantificáveis</b>, como o efeito nos custos de produção, nas vendas totais e no lucro; outros são <b>intangíveis</b>, como o efeito na reputação, na missão e nos valores centrais.</p>
      <p>Os critérios costumam incluir um financeiro: qual opção dá o maior <b>retorno sobre o investimento</b> (ROI), o lucro adicional que um investimento gera dividido por seu custo.</p>
      ${roiTable}
      <p>O ROI de A é ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}; o de B é ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}. A acrescenta mais lucro em dólares, mas B rende mais por dólar investido.</p>
      <p>Outros critérios são:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "Custo, lucro adicional e ROI",
  },
  {
    kicker: '4.3', title: "Ponderando as alternativas", sub: "estruturas, trade-offs e dados imperfeitos",
    body: `
      <p class="lede">Os gestores usam <b>estruturas estratégicas</b> para avaliar alternativas: elas permitem a uma empresa pesar de forma sistemática as variáveis internas e externas de cada opção em relação às suas metas e estratégia de longo prazo. Uma matriz de decisão ponderada é uma das mais simples.</p>
      ${matTable}
      <p>Cada nota é multiplicada pelo peso do seu critério e os produtos são somados: A fica com ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, e B com ${M.TOT0.B.toFixed(1)}. B vence, por pouco.</p>
      <p>Mas os critérios <b>entram em conflito</b>, e alguém precisa decidir quanto cada um vale. Na figura, o peso de marca e missão sobe para ${M.W1[1].toFixed(1)} e o peso do ROI cai para ${M.W1[0].toFixed(1)}: o total de A sobe para ${M.TOT1.A.toFixed(1)} e o de B cai para ${M.TOT1.B.toFixed(1)}. A resposta se inverte mais ou menos um terço do caminho.</p>
      <p>Os gestores muitas vezes precisam priorizar critérios conflitantes com <b>dados limitados ou imperfeitos</b>, aqui lucros projetados e notas estimadas, de modo que até uma decisão cuidadosa pode dar errado. Um bom processo deixa o raciocínio visível, para que possa ser verificado e revisado conforme chegam os dados.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "Uma matriz de decisão ponderada",
  },
  {
    kicker: '4.4', title: "As Cinco Forças de Porter", sub: "quão difícil é lucrar em um mercado",
    body: `
      <p class="lede">As <b>Cinco Forças de Porter</b>, apresentadas por Michael Porter, da Harvard Business School, na <i>Harvard Business Review</i> em 1979, são uma estrutura para avaliar a intensidade competitiva, a atratividade e o lucro potencial de um mercado. Uma empresa pode usá-las para decidir em que novo mercado entrar ou que estratégia de preços adotar.</p>
      <p>Cada força descreve como o poder de um grupo pode ameaçar a capacidade de competir de uma empresa:</p>
      <ul>
        <li><b>Rivalidade entre concorrentes</b>: a intensidade com que as empresas existentes competem, definida pelo número de rivais, pelo quanto seus produtos são diferenciados e pelo poder de precificação que têm. Costuma ser a força mais forte.</li>
        <li><b>Ameaça de novos entrantes</b>: a facilidade com que novas empresas podem entrar, definida pelas <b>barreiras de entrada</b>.</li>
        <li><b>Ameaça de substitutos</b>: produtos que atendem à mesma necessidade do cliente, mas não são concorrentes diretos, como o café feito em casa é para uma cafeteria.</li>
        <li><b>Poder dos clientes</b>: o poder dos compradores de empurrar os preços para baixo, moldado pelo número de clientes, pelos custos de aquisição e pelos <b>custos de troca</b>, os custos financeiros e psicológicos de mudar de produto ou marca.</li>
        <li><b>Poder dos fornecedores</b>: a capacidade dos provedores de recursos de elevar os custos dos insumos, os preços de matérias-primas e peças. O grau de competição no mercado desses recursos define quanto poder os fornecedores têm.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "Cinco forças em torno de um mercado",
  },
  {
    kicker: '4.4', title: "Lendo as cinco forças", sub: "forças fortes, um mercado menos atraente",
    body: `
      <p class="lede">Um mercado é <b>menos atraente</b> quando as forças competitivas são fortes, pois reduzem o lucro potencial, e <b>mais atraente</b> quando são fracas.</p>
      ${forceTable}
      <p>Para avaliar cada força, uma empresa se pergunta: quantos concorrentes diretos existem e quão parecidos são seus produtos? Quão altas são as barreiras de entrada? Com que facilidade os clientes podem atender à necessidade de outra forma? Quantos clientes há, que parcela cada um representa e quanto custa para eles trocar? Quantos fornecedores ela poderia usar e quanto custaria trocar?</p>
      <p>O mercado local de café da ${M.BIZ} pontua ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}, em uma escala de 5 cada: ${M.FORCE_SUM} de 25. Rivalidade, entrada e substitutos são fortes; os clientes são muitos e pequenos, portanto fracos; os fornecedores ficam no meio. Na figura, cada força vai de fraca a forte, uma de cada vez, e o bloco no meio, o que sobra para ser produzido, encolhe conforme as forças se somam.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "Cada força, de fraca a forte",
  },
  {
    kicker: '4.4', title: "Análise SWOT", sub: "forças, fraquezas, oportunidades, ameaças",
    body: `
      <p class="lede">A <b>análise SWOT</b> (FOFA) é uma estrutura para avaliar os fatores internos e externos que afetam a capacidade de uma empresa de atingir suas metas e se manter competitiva.</p>
      <ul>
        <li><b>Forças</b> são vantagens internas: competências essenciais, reconhecimento da marca, propriedade intelectual, qualidade do produto, fundos amplos, funcionários qualificados, uma cadeia de suprimentos eficiente.</li>
        <li><b>Fraquezas</b> são desvantagens internas: falta de competências essenciais, baixo reconhecimento da marca, falhas no produto, fundos limitados, dificuldade para contratar pessoal qualificado, atendimento ruim ao cliente, tecnologia ultrapassada, riscos na cadeia de suprimentos.</li>
        <li><b>Oportunidades</b> são fatores externos fora do controle da empresa que podem ajudá-la: crescimento do mercado, menos concorrência, nova tecnologia, mudanças favoráveis na regulamentação governamental.</li>
        <li><b>Ameaças</b> são fatores externos fora do seu controle que podem prejudicá-la: alta nos custos dos insumos, desastres naturais, regulamentação desfavorável e <b>inovação disruptiva</b>, que muda a forma como os clientes atendem às suas necessidades.</li>
      </ul>
      <p>O teste para classificar um fator são duas perguntas: ele está dentro da empresa ou fora dela, e ajuda ou prejudica? A figura classifica os fatores da ${M.BIZ} na grade, um de cada vez.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "Uma grade SWOT",
  },
  {
    kicker: '4.4', title: "Aplicando a SWOT", sub: "da grade a uma estratégia",
    body: `
      <p class="lede">Uma análise SWOT examina as <b>capacidades internas</b> de uma empresa (recursos financeiros, físicos e humanos e ativos intangíveis, como reconhecimento da marca, reputação e propriedade intelectual) e decide se cada uma é uma força ou uma fraqueza comparando-a com os rivais, os parâmetros do setor, o desempenho passado e o mundo exterior.</p>
      <p>Ela julga os <b>fatores externos</b> (o tamanho potencial do mercado, as preferências dos clientes, os fatores <b>PESTEL</b>, isto é, ${M.PESTEL.slice(0, -1).join(', ')} e ${M.PESTEL.at(-1)}, e as Cinco Forças de Porter) para decidir se o clima é favorável.</p>
      ${swotTable}
      <p>Os resultados orientam as decisões estratégicas: <b>aproveitar</b> as forças, <b>tratar</b> as fraquezas, <b>capitalizar</b> as oportunidades e <b>responder</b> às ameaças. Para a ${M.BIZ}:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "Da SWOT à ação",
  },
];

export const PLATES = {
  functions: { text: "As quatro funções da gestão, como estações em um só circuito: avaliar leva de volta ao planejamento.", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "O que a gestão dirige: recursos humanos (funcionários), recursos financeiros (dinheiro) e recursos físicos (equipamentos, prédios).", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "dinheiro, crédito" : "torradores, cafeterias, vans"]) },
  work: { text: "A gestão em ação, percorrendo o ciclo.", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "O diretor executivo lidera toda a empresa e responde a seus proprietários.", facts: () => [['level', 'executive']] },
  mission: { text: "A visão e a missão com as quais o trabalho de cada departamento está alinhado.", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "Os gerentes de departamento lideram departamentos especializados e coordenam o trabalho de seus funcionários.", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "Os supervisores dirigem o trabalho do dia a dia dos funcionários que se reportam a eles.", facts: () => [['level', "linha de frente"]] },
  links: { text: "Linhas de subordinação: cada pessoa se reporta a um gerente acima.", facts: () => [] },
  flow: { text: "Uma diretriz desce por um departamento (vermelho); um relatório sobe de volta (azul).", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "Um líder se comunica com todas as partes interessadas: falando com clareza e persuasão, ouvindo e agindo a partir do feedback.", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "As pessoas com quem os líderes de uma empresa lidam.", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "Uma mensagem enviada (vermelho) e o feedback de volta (azul).", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: o trabalho que ela própria faz é onde estão suas competências essenciais.`, facts: () => [["tarefas internas", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "O trabalho do dia a dia, cada tarefa exigindo uma competência.", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["feito por", t.who], ['competency', t.comp]]; } },
  staff: { text: "Funcionários contratados ou treinados para a competência que cada tarefa exige.", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "Trabalho fora das competências essenciais, comprado de outras empresas.", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "Pagamento por hora (tinta), salário (cinza) e comissão (azul) em uma semana hipotética.", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `Pagamento por peça: $${M.PAY.piece} por unidade produzida. Paga mais numa semana movimentada e menos numa fraca.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "A produção da semana, de fraca a movimentada.", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "Remuneração total: salário mais benefícios. Hipotético.", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "Quanto custa substituir um gerente que sai. Hipotético.", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "Quanto custa mantê-lo: um aumento e um bônus. Hipotético.", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `Os KPIs da ${M.BIZ}, um para cada tipo de meta.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)} (meta ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `Uma meta de ${d.k}, medida por ${d.kpi}. ${M.met(d) ? "Meta atingida." : "Meta não atingida."}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "A receita de cada ano dividida em CMV, despesas operacionais e lucro operacional.", facts: () => M.FIN.map(y => [y.yr, `receita ${usd(y.rev)}, CMV ${usd(y.cogs)}, despesas operacionais ${usd(y.opex)}`]) },
  opprofit: { text: "Lucro operacional: receita − CMV − despesas operacionais.", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, margem ${pc(y.opm)}`]) },
  cash: { text: "Fluxo de caixa: a variação do caixa ao longo do ano. Lucro e caixa não são a mesma coisa.", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "Custo de aquisição de clientes: gasto de marketing ÷ novos clientes.", facts: () => [['spending', usd(M.CUST.spend)], ["novos clientes", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "Valor vitalício do cliente: pedido médio × pedidos por ano × anos, construído aqui ano a ano.", facts: () => [['order', `$${M.CUST.order}`], ["um ano", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `Entregas no prazo, ${M.GRID} por vez: as atrasadas em vermelho.`, facts: () => [["no prazo", pc(M.ON_TIME)], ["precisão dos pedidos", pc(M.ACCURACY)], ["custo por entrega", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "Os KPIs deste ano, cada um em sua própria escala.", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["este ano", b.fmt(b.v)], ["vs. ano passado", M.beats(b, b.last) ? 'better' : 'worse'], ["vs. setor", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "Um parâmetro interno: o passado da própria empresa.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "Um parâmetro externo: o padrão do setor.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "A meta a que a estratégia serve.", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "A estratégia: como a empresa atingirá a meta.", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "Táticas: as ações que colocam a estratégia em prática.", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "Os dados que definem, avaliam e modificam a estratégia.", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "O modelo PACED: cinco etapas de uma decisão deliberativa.", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "As duas alternativas em discussão.", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "A decisão, passando pelas etapas.", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "Quanto cada alternativa custa de início.", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "O lucro adicional que se projeta que cada uma acrescente por ano.", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "Retorno sobre o investimento: lucro adicional ÷ custo do investimento.", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "Cada alternativa recebe nota de 1–5 em cada critério; 5 é o melhor (para risco, 5 é o menos arriscado).", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: "Quanto cada critério pesa. Passar peso do ROI para a marca inverte a decisão.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "Os totais ponderados: o maior (vermelho) vence.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `O mercado local de café da ${M.BIZ}: Juniper (azul) e seus rivais.`, facts: () => [] },
  potential: { text: "O lucro que as forças deixam para ser obtido: ele encolhe conforme elas se fortalecem.", facts: () => [['forces', `${M.FORCE_SUM} de 25`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `${f.v} de 5`], ["forte quando", f.strong], ["fraca quando", f.weak]] }])),
  swotboard: { text: "SWOT: linhas dentro e fora da empresa, colunas útil e prejudicial.", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `Os fatores da ${M.BIZ}, cada um classificado em seu quadrante.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "O que fazer com cada quadrante.", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "este pagamento", 'kind'], [["pagamento bruto", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "voluntário, antes do imposto" : 'mandatory']), ["<b>pagamento líquido</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["renda tributável", "alíquota sobre os dólares nela"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "$ por mês", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>pagamento líquido</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "prêmios por ano", 'deductible', "sem contas", `${usd0(M.DED_CROSS)} em contas`, `${usd0(3000)} em contas`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "custo de $400 por 14 dias", "como taxa anual"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["pago por", "$ por ano"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>custo de um ano</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "parcela mensal", 'payments', "juros totais"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "retorno esperado"], M.ASSETS.map(a => [a.name, a.insured ? "nenhum: segurado" : `±${a.risk} pontos`, `${a.ret}%`]));
const pathTable = tbl(["depois do ano", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["mix 60/40", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Metas pessoais, orçamento e investimentos", sub: "de um contracheque a um plano",
    body: `
      <p class="lede">As metas de longo prazo de uma família, um diploma, uma casa, uma aposentadoria, um presente, são pagas com o salário: depois dos impostos, depois dos gastos e depois de o tempo fazer o seu trabalho sobre o que foi poupado.</p>
      <p>Este capítulo acompanha uma trabalhadora hipotética, Maya, do contracheque ao plano. Primeiro, o que sai do pagamento antes de ela chegar a vê-lo: impostos de renda e sobre a folha de pagamento, e os benefícios que ela escolhe. Depois, o que ela faz com o resto: um orçamento, um seguro contra as perdas que ela não conseguiria absorver e uma poupança investida para metas de décadas à frente.</p>
      <p>A figura mostra por que a ordem importa. ${ana.name} poupa ${usd0(M.CMP.per)} por ano dos ${ana.from} aos ${ana.to - 1} e depois para; ${ben.name} poupa o mesmo dos ${ben.from} aos ${ben.to - 1}. A ${pc(M.CMP.rate, 0)} ao ano hipotéticos, ${ana.name} investe ${usd0(M.PUT_IN[0])} e tem ${usd0(M.AT65[0])} aos ${M.CMP.end}; ${ben.name} investe ${usd0(M.PUT_IN[1])} e tem ${usd0(M.AT65[1])}. Dez anos cedo valem mais que trinta tarde.</p>
      <p>Esta é a Unidade 5 de AP Business with Personal Finance. Ela não cai no Exame AP e pode ser ensinada depois dele. Contém o <b>Financial Advisor Project</b>: atuando como consultores de uma família fictícia, os alunos analisam sua renda, impostos, gastos, seguros e investimentos, e recomendam um plano para suas metas de educação, moradia, aposentadoria e doações.</p>
      <p>Toda pessoa, plano, taxa e retorno neste capítulo é hipotético, a menos que uma fonte seja citada. Nada aqui é conselho sobre o que comprar.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "Dez anos cedo, trinta tarde",
  },
  {
    kicker: '5.1', title: "Os impostos que as pessoas pagam", sub: "renda, ganhos de capital, folha de pagamento, propriedade, vendas",
    body: `
      <p class="lede">As pessoas pagam impostos aos governos federal, estadual e local. Os tipos, e quanto se paga, variam de estado para estado.</p>
      <ul>
        <li><b>Imposto de renda</b>: uma porcentagem da renda paga ao governo. Para um empregado, parte de cada pagamento é <b>retida</b> e repassada pelo empregador. Uma vez por ano a família entrega a <b>declaração de imposto de renda</b>: paga o que ainda deve ou, se foi retido demais, recebe uma <b>restituição</b>. Os autônomos não têm empregador para reter, então enviam o próprio imposto, em geral em pagamentos trimestrais estimados.</li>
        <li><b>Imposto sobre ganhos de capital</b>: incide sobre um <b>ganho de capital</b>, o lucro quando um ativo, como uma ação ou uma casa, é vendido por mais do que custou. Ele é declarado na mesma declaração anual, em geral a uma alíquota menor que a da renda: as alíquotas federais para ativos mantidos por mais de um ano são ${M.LTCG.join('%, ')}%, conforme a renda.</li>
        <li><b>Impostos sobre a folha de pagamento</b>: retidos dos salários para financiar programas específicos de seguro do governo (na próxima página).</li>
        <li><b>Imposto predial</b>: sobre o valor de uma casa, terreno ou, em alguns lugares, um carro, cobrado por um condado ou cidade. Uma casa de ${usd0(M.PROP.value)} tributada a ${pc(M.PROP.rate)} deve ${usd0(M.PROP_TAX)} por ano, pagos uma vez por ano, duas vezes por ano ou por mês (em geral dentro da parcela do financiamento imobiliário).</li>
        <li><b>Imposto sobre vendas</b>: sobre o preço das coisas compradas, cobrado pela loja e repassado ao estado. A ${pc(M.SALES.rate, 0)}, uma jaqueta de ${usd0(M.SALES.price)} custa ${usd(M.SALES.price + M.SALES_TAX)}.</li>
      </ul>
      <p>Os estados diferem: alguns, como Texas e Flórida, não têm imposto sobre salários; alguns, como Oregon e New Hampshire, não têm imposto estadual sobre vendas. O lugar onde a família mora muda o que ela paga.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "Cinco impostos, cinco arrecadadores",
  },
  {
    kicker: '5.1', title: "Impostos sobre a folha de pagamento", sub: "Social Security e Medicare",
    body: `
      <p class="lede">Certos <b>impostos sobre a folha de pagamento</b> financiam programas específicos de seguro do governo. São retidos de cada pagamento, e o empregador paga uma metade equivalente.</p>
      <p>Nos EUA, os maiores são os impostos FICA (IRS, 2026):</p>
      <ul>
        <li><b>Social Security</b>, que paga benefícios de aposentadoria, invalidez e pensão por morte: ${pc(M.FICA.ss)} dos salários pagos pelo empregado e ${pc(M.FICA.ss)} pelo empregador, sobre salários até um limite anual (${usd0(M.FICA.base2026)} em 2026).</li>
        <li><b>Medicare</b>, o seguro de saúde principalmente para pessoas de 65 anos ou mais: ${pc(M.FICA.med, 2)} de cada um, sobre todos os salários (mais ${pc(M.FICA.addMed)} a mais do empregado sobre salários acima de ${usd0(M.FICA.addAt)}).</li>
      </ul>
      <p>Assim, um empregado vê ${pc(M.FICA_EMP, 2)} do salário retido, e o empregador paga outros ${pc(M.FICA_EMP, 2)} por cima. O <b>seguro-desemprego</b>, que paga os trabalhadores que perdem o emprego, é financiado por impostos sobre a folha de pagamento que os empregadores pagam aos governos federal e estaduais.</p>
      <p>Os <b>autônomos</b> e contratados independentes são ao mesmo tempo empregado e empregador, então pagam as duas metades: ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}, sobre a maior parte de seus ganhos líquidos. Um contratado que recebe a mesma oferta de pagamento que um empregado leva menos para casa.</p>
      <p>No pagamento de ${usd0(M.GROSS)} da Maya, o Social Security e o Medicare levam ${usd(M.SS)} e ${usd(M.MED)} (${pc(M.FICA_EMP, 2)} de ${usd0(M.FICA_W)}, e não de ${usd0(M.GROSS)}: o plano de saúde dela é isento, como mostra o contracheque).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "Metade dela, metade do empregador",
  },
  {
    kicker: '5.1', title: "Um imposto de renda progressivo", sub: "alíquotas marginal e média",
    body: `
      <p class="lede">O imposto de renda federal dos EUA, e alguns impostos de renda estaduais, são <b>progressivos</b>: famílias com renda maior pagam alíquotas maiores.</p>
      <p>A renda é tributada em <b>faixas</b>. Cada alíquota se aplica apenas aos dólares dentro da sua faixa. A figura usa uma tabela simplificada e hipotética (a federal real tem sete faixas, de 10% a 37%, e é ajustada todo ano):</p>
      ${bracketTable}
      <p>Uma renda tributável de ${usd0(x1)} deve ${egTax(x1)} = ${usd0(M.taxOn(x1))}. Uma de ${usd0(x2)} deve ${egTax(x2)} = ${usd0(M.taxOn(x2))}.</p>
      <ul>
        <li>A <b>alíquota marginal</b> é a alíquota sobre o próximo dólar: ${pc(M.marginal(x1), 0)} em ${usd0(x1)}, ${pc(M.marginal(x2), 0)} em ${usd0(x2)}. Os degraus vermelhos.</li>
        <li>A <b>alíquota média</b> é o imposto total dividido pela renda tributável: ${pc(M.avgRate(x1))} e ${pc(M.avgRate(x2))}. A curva azul, sempre abaixo dos degraus.</li>
      </ul>
      <p>O imposto devido é a área vermelha sob os degraus até a renda. Um aumento que cruza para uma faixa mais alta eleva o imposto apenas sobre os dólares acima da linha: ganhar mais nunca deixa uma família com menos depois do imposto de renda.</p>
      <p>Quanto uma família paga depende de sua renda e de suas <b>deduções</b> e <b>créditos</b> (na próxima página).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "Cada alíquota sobre os seus dólares",
  },
  {
    kicker: '5.1', title: "Deduções e créditos", sub: "por que duas rendas podem dever impostos diferentes",
    body: `
      <p class="lede">Uma <b>dedução fiscal</b> reduz a renda tributável e, com isso, o imposto devido. Um <b>crédito fiscal</b> reduz diretamente o imposto devido, dólar por dólar.</p>
      <p>As deduções a que uma família pode ter direito incluem juros de um financiamento imobiliário, contribuições a contas de aposentadoria, doações a instituições de caridade, impostos estaduais e locais pagos e algumas despesas médicas. A maioria das famílias adota uma <b>dedução padrão</b> fixa em vez de listá-las (discriminá-las), a menos que o total delas seja maior.</p>
      <p>Os créditos incluem o crédito fiscal por filho, o crédito por cuidado de filhos e dependentes, créditos de educação para custos de faculdade e créditos para compras específicas que o governo quer incentivar.</p>
      <p>Tome uma renda tributável de ${usd0(M.CR.x)} na tabela simplificada: imposto de ${usd0(M.taxOn(M.CR.x))}.</p>
      <ul>
        <li>Uma <b>dedução</b> de ${usd0(M.CR.amt)} (azul) a leva a ${usd0(M.CR.x - M.CR.amt)} de renda tributável. Esses dólares seriam tributados à sua alíquota marginal, ${pc(M.marginal(M.CR.x), 0)}, então o imposto cai ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}.</li>
        <li>Um <b>crédito</b> de ${usd0(M.CR.amt)} (vermelho) deixa a renda tributável como está e tira ${usd0(M.CR_CRED)} direto do imposto: ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}.</li>
      </ul>
      <p>Um crédito de determinado valor vale mais que uma dedução do mesmo valor, e uma dedução vale mais para uma família numa faixa mais alta. Assim, duas famílias com a mesma renda podem dever impostos muito diferentes.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "Ao longo da curva, ou direto para baixo",
  },
  {
    kicker: '5.1', title: "O contracheque", sub: "pagamento bruto, deduções, pagamento líquido",
    body: `
      <p class="lede">Um <b>contracheque</b> lista o <b>pagamento bruto</b>, as <b>deduções</b> retiradas dele e o <b>pagamento líquido</b>: o valor pelo qual o pagamento é feito.</p>
      <p>O <b>pagamento bruto</b> é tudo o que se ganhou no período de pagamento. Pode vir de um salário anual dividido em períodos de pagamento, de horas trabalhadas vezes um valor por hora, de um valor contratado ou de outro esquema, como comissão. Maya ganha ${usd0(M.PAY.salary)} por ano, pagos a cada duas semanas: ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}.</p>
      ${stubTable}
      <ul>
        <li>As <b>deduções obrigatórias</b> (vermelho) são exigidas por lei e retidas pelo empregador: impostos de renda federal, estadual e local, e impostos sobre a folha de pagamento. As dela: ${usd(M.MANDATORY)}.</li>
        <li>As <b>deduções voluntárias</b> (azul) pagam benefícios que ela escolheu: plano de saúde, planos de poupança para saúde ou cuidado de dependentes, seguro de vida, poupança para aposentadoria, mensalidade sindical. As dela: ${usd(M.VOLUNTARY)}.</li>
      </ul>
      <p>Algumas deduções são <b>antes do imposto</b> (pretax): essa renda fica fora da renda tributável. Sua contribuição de ${usd0(M.K401)} ao 401(k) não é tributada como renda agora, o que lhe poupa cerca de ${pc(M.marginal(M.YEAR_TAXABLE), 0)} federal mais ${pc(M.PAY.state, 0)} estadual sobre ela, ${usd(M.K401_SAVE)}: separar ${usd0(M.K401)} reduz seu pagamento líquido em apenas ${usd(M.K401 - M.K401_SAVE)}. Esse é o incentivo para poupar. (O plano de saúde dela também é isento de Social Security e Medicare; o 401(k) não é.)</p>
      <p>O <b>pagamento líquido</b>, ${usd(M.NET)}, é ${pc(M.NET / M.GROSS, 0)} do bruto. No fim do ano, a declaração acerta as contas: ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} retidos contra ${usd(M.YEAR_TAX)} devidos sobre ${usd0(M.YEAR_TAXABLE)} de renda tributável (depois de uma dedução padrão de ${usd0(M.STD)}), uma restituição de ${usd(M.REFUND)}.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "Do pagamento bruto ao líquido",
  },
  {
    kicker: '5.1', title: "Um orçamento", sub: "planejando um mês de pagamento líquido",
    body: `
      <p class="lede">Um <b>orçamento</b> planeja gastos e poupança a partir da renda <b>líquida</b>, o dinheiro que a família de fato recebe, e não do pagamento bruto.</p>
      <p>Os ${M.PAY.periods} pagamentos de ${usd(M.NET)} da Maya somam ${usd(M.MONTH_NET)} por mês (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). O plano dela:</p>
      ${budgetTable}
      <ul>
        <li>As <b>necessidades</b> (aluguel, comida, transporte, seguro, pagamento de dívidas) vêm primeiro; os <b>desejos</b> podem ser cortados. As necessidades dela somam ${usd0(M.NEEDS)}, ${pc(M.NEEDS / M.MONTH_NET, 0)} do pagamento líquido; os desejos, ${usd0(M.WANTS)}.</li>
        <li>As despesas <b>fixas</b> (aluguel, seguro, parcelas de empréstimo: ${usd0(M.FIXED)}) são as mesmas todo mês; as <b>variáveis</b> mudam, e é nelas que um orçamento costuma ser enxugado.</li>
        <li>O que sobra, ${usd(M.SAVE)}, é <b>poupança</b>, além dos ${usd0(M.K401)} por pagamento que já vão para o 401(k). Poupar primeiro, por transferência automática no dia do pagamento, evita que o dinheiro seja gasto.</li>
      </ul>
      <p>Uma regra prática comum, a <b>50/30/20</b>, destina 50% do pagamento líquido às necessidades, 30% aos desejos e 20% à poupança. Só o aluguel da Maya é ${pc(M.RENT_SHARE, 0)} do pagamento líquido dela, então as necessidades passam bem de 50%: numa cidade de custo alto, a regra é uma referência para comparar, não uma lei.</p>
      <p>A poupança vem em camadas: primeiro um <b>fundo de emergência</b>, em geral de 3 a 6 meses de necessidades (${usd0(M.EMERGENCY[0])} a ${usd0(M.EMERGENCY[1])} no caso dela), depois as metas de longo prazo da seção 5.3.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "O pagamento líquido, dividido",
  },
  {
    kicker: '5.2', title: "Risco segurável", sub: "risco pessoal, patrimonial e de responsabilidade civil",
    body: `
      <p class="lede">As pessoas enfrentam riscos financeiros e físicos: um acidente de carro que causa danos caros, uma doença que as impede de trabalhar. O seguro transfere parte desse risco a uma seguradora, por um preço.</p>
      <p>Um <b>risco segurável</b> é uma perda potencial devida ao acaso, como um acidente ou uma tempestade, que também é <b>quantificável</b> e <b>estatisticamente previsível</b>: uma seguradora consegue estimar a probabilidade de uma perda e quanto ela custaria. (Perder dinheiro numa aposta ou num investimento não é segurável: é escolhido, não acaso.)</p>
      <p>A figura é um grupo hipotético de ${M.POOL.n} motoristas. Cada um tem ${pc(M.POOL.p, 0)} de chance de uma perda de ${usd0(M.POOL.loss)} em um ano, então a perda esperada por motorista é ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}. Ninguém sabe quais motoristas vão bater, mas entre ${M.POOL.n} deles cerca de ${M.POOL.n * M.POOL.p} vão. Cada um paga um prêmio de ${usd0(M.POOL.premium)}: ${usd0(M.POOL_IN)} entram, ${usd0(M.POOL_OUT)} saem em indenizações, ${usd0(M.POOL_LEFT)} sobram para os custos e o lucro da seguradora. Cada motorista troca ${usd0(M.POOL.loss)} incertos por ${usd0(M.POOL.premium)} certos.</p>
      <p>Os riscos seguráveis são de três tipos:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>Risco ${k[0].toUpperCase() + k.slice(1)}</b>: ${d}.</li>`).join('')}
      </ul>
      <p>O risco de responsabilidade civil pode ser o maior: dirigir de forma imprudente e danificar um carro estacionado ou ferir um pedestre torna o motorista responsável pela perda de outra pessoa.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "Muitos pagam por poucos",
  },
  {
    kicker: '5.2', title: "Tipos de seguro", sub: "prêmios, sinistros e cobertura",
    body: `
      <p class="lede">O seguro protege contra a perda financeira de riscos seguráveis. O comprador paga um <b>prêmio</b> (anual, semestral ou mensal) por uma <b>apólice</b> com um valor escolhido de <b>cobertura</b>, e abre um <b>sinistro</b> para ser reembolsado depois de uma perda.</p>
      <ul>
        <li>O <b>seguro-saúde</b> reembolsa cuidados clinicamente necessários e, em alguns casos, cuidados preventivos. Costuma ser um benefício do empregado, com o empregador pagando parte ou todo o prêmio.</li>
        <li>O <b>seguro de automóvel</b> cobre os danos ao carro do segurado e, como cobertura de responsabilidade civil, os danos e ferimentos que o motorista causa a outros.</li>
        <li>Os seguros <b>residencial</b> e <b>de inquilino</b> cobrem a casa ou os pertences dentro dela, e a responsabilidade por ferimentos a outros, como a queda de um visitante.</li>
        <li>O <b>seguro de vida</b> paga uma quantia aos <b>beneficiários</b> indicados quando o segurado morre, para substituir a renda perdida, pagar despesas de fim de vida ou financiar as necessidades futuras dos dependentes.</li>
        <li>As <b>garantias estendidas</b> e os contratos de serviço em compras caras, como carros e eletrodomésticos, funcionam como um tipo de seguro sobre aquele item.</li>
      </ul>
      <p>Na figura, cada apólice mostra os riscos que cobre, em azul: pessoal, patrimonial, responsabilidade civil. O de automóvel é o único que cobre os três.</p>
      <p>Alguns seguros são <b>obrigatórios</b>, e as regras variam por estado e por país. A maioria dos estados dos EUA exige seguro de responsabilidade civil para automóveis, e um credor que concede um financiamento imobiliário exige que o proprietário segure o imóvel.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "O que cada apólice cobre",
  },
  {
    kicker: '5.2', title: "Escolhendo a cobertura", sub: "prêmios, franquias e tolerância ao risco",
    body: `
      <p class="lede">De quanto seguro uma família precisa depende das exigências legais, de sua <b>tolerância ao risco</b> e de seu número de <b>dependentes</b>. Em grande parte, ela decide quanto risco assumir por conta própria.</p>
      <p>A <b>franquia</b> (deductible) é o que o segurado paga por uma perda antes de a seguradora pagar. Uma franquia maior significa um prêmio menor. Dois planos de saúde hipotéticos (simplificado: depois da franquia, o plano paga tudo):</p>
      ${planTable}
      <p>Sem contas, o plano de franquia alta é ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))} mais barato. Com contas grandes, o plano de franquia baixa é ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))} mais barato. Custam o mesmo com ${usd0(M.DED_CROSS)} em contas.</p>
      <ul>
        <li>Quem tem <b>baixa tolerância ao risco</b> pode comprar uma cobertura mais completa por um prêmio maior para evitar custos surpresa depois.</li>
        <li>Quem tem <b>maior tolerância ao risco</b> (e poupança para cobri-lo) pode comprar menos cobertura ou uma franquia maior, sabendo que uma emergência pode custar mais do próprio bolso.</li>
        <li>Uma família com dependentes precisa de mais: cobertura de saúde familiar, mais carros para segurar, mais seguro de vida para sustentá-los.</li>
      </ul>
      <p>Os prêmios caem com um comportamento menos arriscado: um histórico de direção limpo reduz os prêmios do seguro de automóvel; não fumar reduz os do seguro de vida. E mentir num formulário ou forjar um sinistro é <b>fraude de seguro</b>, um crime; assim como um vendedor de seguros deturpar uma apólice ou seus benefícios.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "Pague agora, ou pague se acontecer",
  },
  {
    kicker: '5.2', title: "Protegendo-se contra fraudes", sub: "empréstimos predatórios, phishing, roubo de identidade",
    body: `
      <p class="lede">As famílias enfrentam riscos pessoais e financeiros por causa de <b>empréstimos predatórios</b> (enganação e táticas agressivas de venda) e de <b>fraudes</b>: phishing, roubo de identidade e golpes on-line.</p>
      <p>Um empréstimo predatório esconde seu custo. Três formas hipotéticas de tomar ${usd0(M.LOAN.amt)} emprestados por ${M.LOAN.days} dias:</p>
      ${loanTable}
      <p>A tarifa de ${usd0(M.LOANS[2].fee)} do empréstimo payday parece pequena, mas é ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} por duas semanas: ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} ao ano. Renovada várias vezes, as tarifas se acumulam mais rápido do que o empréstimo é pago.</p>
      <p>Para se proteger de empréstimos predatórios: <b>compare as condições</b> de várias fontes pela taxa percentual anual (APR), <b>resista à pressão</b> para aceitar rápido e peça conselho a um <b>consultor de crédito sem fins lucrativos</b> antes de assinar.</p>
      <p>Para se proteger de fraudes:</p>
      <ul>
        <li>Avalie se uma oferta é confiável: retornos garantidos, prêmios que exigem uma tarifa e prazos urgentes são sinais de alerta.</li>
        <li>Não compartilhe informações pessoais ou financeiras em resposta a uma ligação, mensagem ou e-mail que você não esperava (<b>phishing</b>); entre em contato com a empresa por um número que você conhece.</li>
        <li><b>Congele</b> seu crédito nas três agências de crédito (grátis por lei), para que ninguém abra uma conta em seu nome: <b>roubo de identidade</b>.</li>
        <li>Se você for vítima de um golpe, denuncie e procure assistência jurídica.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "Os mesmos $400, três preços",
  },
  {
    kicker: '5.3', title: "Metas: educação e uma casa", sub: "pagar a faculdade, alugar ou comprar",
    body: `
      <p class="lede">As metas de longo prazo costumam incluir pagar a <b>educação pós-secundária</b> (a própria ou a de um dependente), <b>comprar uma casa</b> e poupar para a <b>aposentadoria</b>. Planejar com antecedência é o que as torna acessíveis.</p>
      <p>Onde estudar e o quê depende das metas de carreira e do dinheiro disponível. A faculdade costuma ser paga com uma combinação de poupança, empréstimos estudantis, bolsas, auxílios e trabalho-estudo. Um ano hipotético:</p>
      ${collegeTable}
      <p>Auxílios e bolsas não precisam ser devolvidos; empréstimos precisam, com juros. Os <b>empréstimos estudantis federais</b> podem ter juros menores e pagamento mais flexível que os empréstimos <b>privados</b>, e alguns são <b>subsidiados</b>: o governo paga os juros enquanto o aluno está estudando.</p>
      <p>Onde morar, e se alugar ou comprar, depende de preferências e de dinheiro. Uma casa é comprada com poupança (a <b>entrada</b>) e um <b>financiamento imobiliário</b> para o qual o comprador precisa se qualificar. A parcela mensal depende do tamanho do empréstimo, do prazo de pagamento e da taxa de juros, que é <b>fixa</b> durante todo o empréstimo ou <b>ajustável</b>. Numa casa de ${usd0(M.HOME.price)} com ${pc(M.HOME.down, 0)} de entrada, ${usd0(M.LOAN_AMT)} emprestados a ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>O empréstimo de 15 anos custa ${usd0(M.PAY15 - M.PAY30)} a mais por mês e ${usd0(M.INT30 - M.INT15)} a menos de juros no total. Cada ponto na taxa muda a parcela em cerca de ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)} por mês no empréstimo de 30 anos.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "A parcela e a taxa",
  },
  {
    kicker: '5.3', title: "Metas: aposentadoria e doações", sub: "fontes de renda na aposentadoria, poupança automática, caridade",
    body: `
      <p class="lede">Quando se aposentar, e onde morar então, depende de preferências, saúde e do dinheiro disponível. A renda na aposentadoria costuma vir de várias fontes ao mesmo tempo.</p>
      <ul>
        <li><b>Social Security</b> (nos EUA): um benefício mensal a partir dos 62 anos, maior quanto mais se adia, até os 70 anos.</li>
        <li><b>Planos patrocinados pelo empregador</b>, como um 401(k), financiados por desconto em folha, muitas vezes com uma contribuição equivalente do empregador.</li>
        <li><b>Investimentos pessoais</b>, como uma conta de aposentadoria individual (IRA).</li>
        <li><b>Ganhos contínuos</b> de trabalho de meio período.</li>
      </ul>
      <p>O casal hipotético da figura recebe ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}: ${usd0(M.RET_TOTAL)} por mês contra ${usd0(M.RET_NEED)} de gastos. Sem as camadas de poupança, só o Social Security cobriria ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}.</p>
      <p>Poupar é difícil só com força de vontade. A <b>tecnologia financeira</b> elimina a decisão: <b>desconto em folha</b> para um plano de aposentadoria, ou uma <b>transferência automática</b> de, digamos, ${usd0(M.AUTO.per)} a cada pagamento para a poupança (${usd0(M.AUTO.per * M.AUTO.periods)} por ano, sem perceber).</p>
      <p>Casais que combinam suas finanças evitam conflitos conversando e concordando sobre as metas de longo prazo antes de comprometer o dinheiro com elas.</p>
      <p>A <b>doação de caridade</b> também é uma meta. Quais organizações apoiar, e como (doações únicas, doações recorrentes ou doações de <b>legado</b> deixadas em testamento), depende de como a missão e o impacto de uma organização sem fins lucrativos se encaixam nos valores de quem doa. Doações a instituições de caridade qualificadas também podem ser dedutíveis de impostos.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "Renda de quatro fontes",
  },
  {
    kicker: '5.3', title: "Ativos financeiros", sub: "risco e retorno esperado",
    body: `
      <p class="lede">O dinheiro poupado para metas de longo prazo pode ser mantido em muitos <b>ativos financeiros</b>, que diferem no risco de perda e no retorno esperado. Mais retorno esperado só vem com mais risco.</p>
      <ul>
        <li><b>Contas de poupança</b> e <b>certificados de depósito</b> (CDs): baixo risco. Os depósitos são segurados pelo governo federal (a FDIC nos bancos, a NCUA nas cooperativas de crédito) até ${usd0(M.FDIC)} por depositante por instituição, e um CD paga uma taxa fixa por um prazo fixo. Retornos baixos.</li>
        <li><b>Títulos</b>: empréstimos a um governo ou empresa que pagam juros. Os títulos do governo estão entre os mais seguros.</li>
        <li><b>Ações</b>: participações de propriedade em uma empresa. O valor de uma ação depende do sucesso do negócio, então ela tem maior risco, com maior retorno esperado.</li>
        <li><b>Fundos mútuos</b>: dinheiro reunido de muitos investidores, aplicado em muitas ações e/ou títulos.</li>
      </ul>
      ${assetTable}
      <p>Os números são ilustrativos, não dados: o que é real é a ordem. A poupança segurada (azul) fica em risco zero e nos retornos mais baixos; a ação de uma empresa oscila mais. Um fundo com muitas ações espera quase o mesmo retorno que uma ação, com menos da metade da oscilação, o primeiro sinal de diversificação (5.3, última página).</p>
      <p>Comprar ações ou títulos exige uma <b>corretora</b>. As <b>corretoras de desconto</b> cobram tarifas menores e dão menos conselhos do que as firmas de <b>serviço completo</b>.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "Risco contra retorno",
  },
  {
    kicker: '5.3', title: "Juros compostos", sub: "por que começar cedo vence",
    body: `
      <p class="lede">Poupadores que começam jovens e mantêm seus ativos por muito tempo ganham mais, por causa dos <b>juros compostos</b>: o retorno de cada ano é obtido sobre os retornos de todos os anos anteriores.</p>
      <p>A ${pc(M.CMP.rate, 0)} ao ano hipotéticos, um saldo cresce por um fator de 1.07 a cada ano: ${usd0(1000)} viram ${usd0(1000 * 1.07 ** 10)} em 10 anos e ${usd0(1000 * 1.07 ** 30)} em 30. O crescimento é lento no começo e rápido no fim.</p>
      ${tbl(['', 'saves', "investe", `tem aos ${M.CMP.end}`], M.SAVERS.map((s, i) => [s.name, `${usd0(M.CMP.per)} por ano, dos ${s.from} aos ${s.to - 1} anos`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} para aos ${ana.to}, com ${usd0(M.balance(ana, ana.to))}, e não acrescenta mais nada. O dinheiro rende por ${M.CMP.end - ana.to} anos: ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}. ${ben.name} investe três vezes mais e termina ${usd0(M.AT65[0] - M.AT65[1])} atrás: o dinheiro dele teve menos tempo para crescer.</p>
      <p>Uma verificação rápida: a uma taxa de <i>r</i>% ao ano, o dinheiro dobra em cerca de 72 ÷ <i>r</i> anos (a <b>regra dos 72</b>): a 7%, mais ou menos a cada ${+(72 / 7).toFixed(1)} anos.</p>
      <p>Os juros compostos agem contra os tomadores de empréstimo da mesma forma: os juros não pagos de uma dívida também rendem juros.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "O tempo faz o trabalho",
  },
  {
    kicker: '5.3', title: "O que reduz um retorno", sub: "tarifas, impostos, inflação e vieses",
    body: `
      <p class="lede">Um retorno <b>nominal</b> não é o que o investidor fica. Tarifas, impostos e inflação levam, cada um, uma parte, e os próprios vieses do investidor podem levar mais.</p>
      <ul>
        <li><b>Tarifas</b>: tarifas de transação para comprar e vender, tarifas de gestão de fundos, tarifas de consultoria profissional. Saem todo ano, então também se compõem. Sobre ${usd0(M.DRAG.P)} a ${pc(M.DRAG.ret, 0)} por ${M.DRAG.years} anos, uma tarifa anual de ${pc(M.DRAG.fee, 0)} reduz ${usd0(M.D30[0])} a ${usd0(M.D30[1])}.</li>
        <li><b>Impostos</b> sobre juros, dividendos e ganhos de capital. Os investidores comparam se o retorno de um ativo é tributado, e a que alíquota: os juros são tributados como renda; os ganhos de capital de longo prazo a ${M.LTCG.join(', ')}%; algumas contas (como um 401(k) ou IRA) adiam ou evitam o imposto.</li>
        <li>A <b>inflação</b> reduz o poder de compra do dinheiro. O retorno <b>real</b> (ajustado pela inflação) é aproximadamente o retorno nominal menos a inflação: (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. Depois da tarifa e de ${pc(M.DRAG.infl, 0)} de inflação, os ${usd0(M.D30[1])} compram o que ${usd0(M.D30[2])} compram hoje (vermelho).</li>
      </ul>
      <p>Os investidores olham tanto os retornos nominais quanto os reais ao escolher ativos.</p>
      <p>Os <b>vieses comportamentais</b> comuns também prejudicam os retornos. O <b>excesso de confiança</b> leva os investidores a correr riscos desnecessários, como apostar pesado em uma só ação. A <b>aversão à perda</b>, sentir mais uma perda do que um ganho igual, leva-os a vender numa queda, travando a perda.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "Nominal, depois das tarifas, real",
  },
  {
    kicker: '5.3', title: "Um plano de poupança e investimento", sub: "horizonte de tempo, tolerância ao risco, diversificação",
    body: `
      <p class="lede">Para buscar metas de longo prazo, uma família decide como dividir seu dinheiro entre ativos financeiros. Ela pesa quanto cada meta vai custar, quanto pode poupar a cada período de pagamento, seu <b>horizonte de tempo</b>, sua <b>tolerância ao risco</b> e o retorno esperado de cada ativo.</p>
      <p>A figura acompanha ${usd0(10000)} por 10 anos com retornos hipotéticos, com uma queda brusca no ano 3:</p>
      ${pathTable}
      <ul>
        <li>Um <b>horizonte de tempo longo</b> comporta ativos mais arriscados e de maior retorno, porque há tempo de esperar que se recuperem depois de uma queda: depois de 10 anos, o fundo de ações está à frente.</li>
        <li>Um <b>horizonte de tempo curto</b> favorece ativos mais seguros. O dinheiro necessário no ano ${M.MIX.need} teria de ser vendido logo depois de uma queda de ${pc(PCT_STOCK_FALL, 0)} das ações.</li>
        <li>Baixa tolerância ao risco aponta para poupança segurada e CDs com retorno menor; maior tolerância, para ações e fundos mútuos.</li>
      </ul>
      <p>A <b>diversificação</b> distribui o dinheiro entre ativos com riscos e retornos esperados diferentes. O mix de ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} caiu apenas ${pc(PCT_MIX_FALL, 0)} na queda e ainda assim cresceu para ${usd0(M.PATHS[2][10])}: retornos maiores no longo prazo sem risco excessivo.</p>
      <p>Os investidores comparam seus resultados com um <b>referencial</b> (benchmark), como um índice de ações (o S&amp;P 500, de 500 grandes empresas dos EUA) ou um índice de títulos. Quem quer ajuda escolhe um <b>consultor financeiro</b> pela licença, certificações (como Certified Financial Planner), formação, experiência e custo.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "Atravessando uma queda",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Maya com imposto retido em um ano", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["alíquotas federais de longo prazo", `${M.LTCG.join(', ')}%`], ["ganhos de curto prazo", "tributados como renda"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["valor avaliado", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["um ano", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: sobre ${t.on}; ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: "O imposto da vez, erguido do seu pedestal.", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `Social Security: ${pc(M.FICA.ss)} dos salários pagos pelo empregado e o mesmo pelo empregador, até o limite salarial; ${pc(2 * M.FICA.ss)} pelo autônomo.`, facts: () => [["no pagamento da Maya", usd(M.SS)], ["limite salarial, 2026", usd0(M.FICA.base2026)]] },
  med: { text: `Medicare: ${pc(M.FICA.med, 2)} de cada lado sobre todos os salários; ${pc(2 * M.FICA.med)} pelo autônomo.`, facts: () => [["no pagamento da Maya", usd(M.MED)], ["adicional acima de " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "A alíquota marginal: a alíquota sobre cada próximo dólar de renda tributável. Cada alíquota se aplica apenas dentro da sua faixa.", facts: s => [['income', usd0(brx(s))], ["alíquota marginal", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "A alíquota média: o imposto total dividido pela renda tributável. Ela sobe com a renda, mas fica abaixo da maior alíquota marginal paga.", facts: s => [['income', usd0(brx(s))], ["taxa média", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "O imposto devido: a área sob os degraus das alíquotas marginais, faixa por faixa.", facts: s => [["renda tributável", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "Renda tributável: a renda depois das deduções antes do imposto e da dedução padrão ou discriminada.", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "Imposto devido na tabela simplificada. Sua inclinação é a alíquota marginal.", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `Uma dedução de ${usd0(M.CR.amt)}: a renda tributável cai ${usd0(M.CR.amt)}, então o imposto cai a alíquota marginal vezes esse valor.`, facts: () => [["alíquota marginal", pc(M.marginal(M.CR.x), 0)], ["imposto economizado", usd0(M.CR_DED)]] },
  cred: { text: `Um crédito de ${usd0(M.CR.amt)}: o próprio imposto cai ${usd0(M.CR.amt)}.`, facts: () => [["imposto antes", usd0(M.taxOn(M.CR.x))], ["imposto depois", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "A renda tributável e o imposto dela, antes e depois.", facts: () => [["renda tributável", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "Pagamento bruto: tudo o que se ganhou no período de pagamento, antes de qualquer dedução.", facts: () => [['salary', usd0(M.PAY.salary)], ["períodos de pagamento", M.PAY.periods], ["pagamento bruto", usd(M.GROSS)]] },
  pre: { text: "Deduções voluntárias que ela escolheu, ambas antes do imposto: ficam fora da renda que é tributada.", facts: () => [['401(k)', usd(M.K401)], ["plano de saúde", usd(M.HEALTH)], ["imposto de renda que elas economizam", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "Deduções obrigatórias, retidas por lei: impostos de renda e impostos sobre a folha de pagamento.", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "Pagamento líquido: o que sobra depois de todas as deduções, o valor do contracheque.", facts: () => [["pagamento líquido", usd(M.NET)], ["parcela do bruto", pc(M.NET / M.GROSS, 0)], ["por mês", usd(M.MONTH_NET)]] },
  plan: { text: "O plano da Maya para um mês de pagamento líquido, linha por linha: necessidades em cinza, desejos em azul.", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "Poupança: o que sobra depois dos gastos, e o que a regra prática reservaria.", facts: () => [["o plano dela", usd(M.SAVE)], ["20% do pagamento líquido", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "A regra prática 50/30/20 aplicada ao pagamento líquido dela.", facts: () => [["necessidades, 50%", usd0(M.RULE[0] * M.MONTH_NET)], ["desejos, 30%", usd0(M.RULE[1] * M.MONTH_NET)], ["poupança, 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} motoristas, cada um diante da mesma pequena chance de uma grande perda.`, facts: () => [["probabilidade de uma perda", pc(M.POOL.p, 0)], ["tamanho de uma perda", usd0(M.POOL.loss)], ["perda esperada de cada um", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "Os motoristas que têm uma perda este ano. O grupo paga as indenizações deles.", facts: () => [['claims', M.HIT.length], ["pago em indenizações", usd0(M.POOL_OUT)]] },
  pool: { text: "O fundo da seguradora: prêmios de todos, indenizações para poucos. O que sobra cobre os custos e o lucro.", facts: () => [["prêmios recebidos", usd0(M.POOL_IN)], ["indenizações pagas", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `Seguro ${p.name}: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "A apólice da vez.", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `Franquia baixa: ${usd0(A.prem)} por mês em prêmios; ela paga os primeiros ${usd0(A.ded)} das contas.`, facts: s => [['bills', usd0(dl(s))], ["o ano dela", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `Franquia alta: ${usd0(Bp.prem)} por mês; ela paga os primeiros ${usd0(Bp.ded)} das contas.`, facts: s => [['bills', usd0(dl(s))], ["o ano dela", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "Onde os dois planos custam o mesmo. Abaixo disso, a franquia alta é mais barata; acima, a franquia baixa.", facts: () => [['bills', usd0(M.DED_CROSS)], ["qualquer um dos planos", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "As contas médicas deste ano, de nenhuma a grandes.", facts: s => [['bills', usd0(dl(s))], ["plano mais barato", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `uma tarifa fixa de ${usd0(M.LOANS[i].fee)} por duas semanas` : `${pc(M.LOANS[i].apr, 0)} por ano`}.`, facts: () => [["custo de $400, 14 dias", usd(M.loanCost(M.LOANS[i]))], ["como taxa anual", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `Um financiamento imobiliário de taxa fixa de ${M.MORT.terms[0]} anos sobre ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["juros totais", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `Um financiamento imobiliário de taxa fixa de ${M.MORT.terms[1]} anos sobre ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["juros totais", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "A taxa de juros do empréstimo: quanto maior, maior cada parcela.", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: uma fonte da renda do casal na aposentadoria.`, facts: () => [["por mês", usd0(M.RETIRE[i][1])], ["parcela da renda", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "O que o casal espera gastar por mês na aposentadoria.", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["de sobra", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: segurado até ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} pontos`], ["retorno esperado", `${a.ret}%`]] }])),
  asnow: { text: "O ativo da vez.", facts: s => [['asset', asset(s).name], ["retorno esperado", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} poupa ${usd0(M.CMP.per)} por ano dos ${ana.from} aos ${ana.to - 1}, depois deixa render.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["aplicado", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} poupa ${usd0(M.CMP.per)} por ano dos ${ben.from} aos ${ben.to - 1}.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["aplicado", usd0(M.PUT_IN[1])]] },
  years: { text: "Os anos em que cada um faz depósitos.", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `O retorno nominal: ${pc(M.DRAG.ret, 0)} ao ano.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `Depois de uma tarifa anual de ${pc(M.DRAG.fee, 0)}: ${pc(M.DRAG.ret - M.DRAG.fee, 0)} ao ano.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `Depois da tarifa e de ${pc(M.DRAG.infl, 0)} de inflação, em dólares de hoje: ${pc(M.REAL_RATE, 2)} ao ano.`, facts: s => [['year', dt(s).toFixed(0)], ["compra o que isto compra hoje", usd0(M.growReal(dt(s)))]] },
  stock: { text: "Um fundo de ações com retornos hipotéticos, com uma queda de 30% no ano 3.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "Um fundo de títulos com retornos hipotéticos: menores, mais estáveis.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} em ações e ${pc(1 - M.MIX_W, 0)} em títulos, reequilibrados a cada ano: um mix diversificado.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `Um horizonte de tempo curto: o dinheiro é necessário depois do ano ${M.MIX.need}, logo depois da queda.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "ano 1", "ano 2", "ano 3"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>custo</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "PIB nominal", 'deflator', "PIB real"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Indicadores econômicos e o ciclo econômico", sub: "medindo uma economia",
    body: `
      <p class="lede">Para conduzir uma economia, primeiro é preciso medi-la: quanto ela produz, quantas pessoas querem trabalhar e não encontram emprego, e com que rapidez os preços sobem.</p>
      <p>A figura mostra o <b>fluxo circular da renda</b>. As famílias são donas dos fatores de produção e vendem seus serviços às empresas; as empresas os usam para produzir bens e serviços e os vendem de volta às famílias. O dinheiro (vermelho) circula em um sentido; os bens, serviços e fatores (azul) circulam no outro.</p>
      <p>Cada dólar gasto em um bem final é um dólar da receita de alguma empresa, e cada dólar de receita é pago como renda de alguém: salários, aluguel, juros ou lucro. Assim, o gasto total, a renda total e o valor da produção total são três visões de um mesmo número, o <b>produto interno bruto</b>.</p>
      <p>Este capítulo mede a produção (o <b>PIB</b>, nominal e real), o mercado de trabalho (a <b>taxa de desemprego</b>) e os preços (o <b>índice de preços ao consumidor</b> e a inflação), e depois acompanha os três ao longo do <b>ciclo econômico</b>. No exame AP, esta unidade corresponde a 12–17% das questões de múltipla escolha.</p>`,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "O fluxo circular",
  },
  {
    kicker: '2.1', title: "O fluxo circular", sub: "famílias, empresas, governo e resto do mundo",
    body: `
      <p class="lede">O modelo do fluxo circular mostra quem paga a quem em uma economia, e em troca de quê.</p>
      <p>Há dois mercados. No <b>mercado de produtos</b>, as famílias compram bens e serviços das empresas. No <b>mercado de fatores</b> (mercado de recursos), as empresas compram das famílias os serviços de trabalho, terra, capital e capacidade empreendedora, pagando salários, aluguel, juros e lucro. O dinheiro flui no sentido oposto ao dos bens e fatores que ele paga.</p>
      <p>O <b>governo</b> entra no circuito: ele arrecada <b>impostos</b>, compra bens e serviços (<i>G</i>) no mercado de produtos e paga <b>transferências</b>, como a previdência social e o seguro-desemprego, às famílias. As transferências são renda para as famílias, mas não compram produção, então não fazem parte de <i>G</i> nem do PIB.</p>
      <p>O <b>resto do mundo</b> compra nossas <b>exportações</b> (<i>X</i>) e nos vende <b>importações</b> (<i>M</i>). O gasto de estrangeiros em bens produzidos aqui é uma injeção no fluxo; nosso gasto em bens produzidos no exterior é um vazamento. A poupança (por meio do setor financeiro) também é um vazamento; o gasto com investimento é uma injeção.</p>
      <p>Em uma economia hipotética, as famílias gastam US$${E.C} bilhões, as empresas investem US$${E.I} bilhões, o governo compra US$${E.G} bilhões, os estrangeiros compram US$${E.X} bilhões em exportações e a economia importa US$${E.M} bilhões. Seu PIB é ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = US$${M.GDP} bilhões.</p>`,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "O governo e o resto do mundo entram no fluxo",
  },
  {
    kicker: '2.1', title: "O PIB, contado de três formas", sub: "despesa, renda e valor adicionado",
    body: `
      <p class="lede">O <b>produto interno bruto</b> é o valor de mercado de todos os bens e serviços <b>finais</b> produzidos dentro de um país em um determinado período.</p>
      <p><b>Final</b> significa comprado pelo último usuário. Um agricultor vende trigo por US$${M.CHAIN[0][2]}, um moleiro o transforma em farinha e a vende por US$${M.CHAIN[1][2]}, e um padeiro a transforma em pão vendido por US$${M.CHAIN[2][2]}. Somar as três vendas (US$${M.ALL_SALES}) contaria o trigo três vezes. O trigo e a farinha são <b>bens intermediários</b>, consumidos na produção do pão.</p>
      <p>Conte apenas o <b>valor adicionado</b> de cada empresa, ou seja, suas vendas menos o que ela comprou de outras empresas: ${M.VA.join(' + ')} = US$${M.CHAIN[2][2]}, exatamente o preço do bem final. Essa é a abordagem do <b>valor adicionado</b> (da produção).</p>
      <p>A <b>abordagem do gasto</b> soma os gastos com bens e serviços finais: <b>PIB = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>, ou seja, consumo mais investimento privado bruto (novo capital, novas moradias e aumentos de estoques) mais compras do governo mais exportações líquidas (exportações − importações).</p>
      <p>A <b>abordagem da renda</b> soma o que esse gasto remunera: salários, aluguel, juros e lucros, mais a depreciação e os impostos sobre a produção. Para a economia hipotética, ambas dão US$${M.GDP} bilhões. Nos Estados Unidos, o Bureau of Economic Analysis (BEA) estima o PIB a cada trimestre.</p>`,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "Valor adicionado, gasto e renda",
  },
  {
    kicker: '2.2', title: "O que o PIB deixa de fora", sub: "e o que ele não consegue mostrar",
    body: `
      <p class="lede">O PIB conta apenas bens e serviços novos, finais e vendidos em mercados. Muitas transações não passam em um desses testes.</p>
      <ul>
        <li><b>Bens intermediários</b>: já estão dentro do preço do bem final.</li>
        <li><b>Bens usados</b>: contados no ano em que foram produzidos. (O serviço de um revendedor ao revendê-los é novo e conta.)</li>
        <li><b>Transações financeiras</b>: comprar ações ou títulos troca um ativo por outro; nada é produzido. (A comissão do corretor conta.)</li>
        <li><b>Transferências</b>: previdência social, seguro-desemprego, assistência social. A renda muda de mãos; nada é comprado.</li>
        <li><b>Produção fora do mercado</b>: cozinhar, limpar e cuidar de crianças em casa, sem pagamento.</li>
        <li><b>A economia informal</b>: o trabalho não declarado e ilegal é produção real que o PIB não capta.</li>
        <li><b>Importações</b>: entram em <i>C</i>, <i>I</i> ou <i>G</i> quando compradas e são subtraídas de novo em <i>M</i>, de modo que a produção estrangeira nunca conta no nosso PIB.</li>
      </ul>
      <p>O PIB mede a produção, não o bem-estar. Ele ignora o lazer, a qualidade do meio ambiente e como a produção é distribuída. Uma população maior também eleva o PIB, então, para comparar padrões de vida, os economistas usam o <b>PIB real per capita</b>: o PIB real dividido pela população.</p>`,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "Contado ou deixado de fora",
  },
  {
    kicker: '2.3', title: "Quem conta como desempregado", sub: "a força de trabalho e a taxa de desemprego",
    body: `
      <p class="lede">Você só está <b>desempregado</b> se não tem emprego, está disponível para trabalhar e procurou trabalho ativamente nas últimas quatro semanas (ou está em dispensa temporária, esperando ser chamado de volta).</p>
      <p>O Bureau of Labor Statistics (BLS) apura isso todo mês pela Current Population Survey, com cerca de 60,000 domicílios. Ele parte da população civil não institucionalizada com 16 anos ou mais (ninguém nas Forças Armadas, em prisões ou em asilos) e classifica cada adulto em um de três grupos:</p>
      <ul><li><b>ocupado</b>: fez algum trabalho remunerado na semana da pesquisa (mesmo uma hora, então trabalhadores de meio período contam), ou tinha emprego e estava temporariamente ausente;</li>
      <li><b>desempregado</b>: como acima;</li><li><b>fora da força de trabalho</b>: todos os demais, como estudantes em tempo integral, aposentados e pessoas que cuidam da família em casa.</li></ul>
      <p>A <b>força de trabalho</b> é a soma dos ocupados e dos desempregados. Em um país hipotético com ${P.pop * P.per} milhões de adultos (cada figura representa ${P.per} milhões), ${P.emp * P.per} milhões estão ocupados e ${P.unemp * P.per} milhões desempregados:</p>
      <p>taxa de desemprego = desempregados ÷ força de trabalho = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>; taxa de participação na força de trabalho = força de trabalho ÷ população adulta = ${pc(B4.lfpr, 0)}.</p>
      <p>Então ${P.gaveUp * P.per} milhões dos desempregados deixam de procurar, acreditando que não há vagas. Esses <b>trabalhadores desalentados</b> saem da força de trabalho, e a taxa <i>cai</i>, para ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)}, embora ninguém tenha encontrado emprego. A taxa oficial (a U-3 do BLS) também conta como ocupados os <b>subempregados</b>, trabalhadores de meio período que querem trabalhar em tempo integral; a U-6, mais ampla, os inclui de volta, junto com os desalentados e outros trabalhadores marginalmente ligados ao mercado.</p>`,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "Classificando os adultos",
  },
  {
    kicker: '2.3', title: "Tipos de desemprego", sub: "friccional, estrutural, cíclico e a taxa natural",
    body: `
      <p class="lede">Sempre existe algum desemprego, mesmo em uma economia saudável; o restante vai e vem com o ciclo econômico.</p>
      <p><b>Desemprego friccional</b>: pessoas entre empregos ou que acabaram de entrar na força de trabalho, em busca de uma boa combinação. Um recém-formado procurando o primeiro emprego, um trabalhador que pediu demissão para encontrar um melhor.</p>
      <p><b>Desemprego estrutural</b>: um descompasso entre as habilidades ou a localização dos trabalhadores e as vagas disponíveis, muitas vezes depois de a tecnologia ou o comércio mudarem um setor. Dura mais, e a solução é requalificação ou mudança de local.</p>
      <p><b>Desemprego cíclico</b>: causado por uma queda no gasto total em uma recessão. Quando a produção cai, as empresas precisam de menos trabalhadores.</p>
      <p>A <b>taxa natural de desemprego</b> é a friccional mais a estrutural: a taxa quando o desemprego cíclico é zero. A economia está então em <b>pleno emprego</b>, produzindo seu produto potencial, mesmo que a taxa de desemprego não seja zero. Na economia hipotética da figura, a taxa natural é ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%.</p>
      <p>Em uma recessão, a taxa efetiva sobe acima da taxa natural (o desemprego cíclico é positivo). Em um boom, ela cai abaixo dela: o desemprego cíclico é negativo, porque as pessoas encontram emprego mais rápido que o normal. A própria taxa natural pode mudar com o tempo, com a demografia, com políticas como o seguro-desemprego e com a qualidade da combinação entre trabalhadores e vagas.</p>`,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "O desemprego ao longo de um ciclo",
  },
  {
    kicker: '2.4', title: "O índice de preços ao consumidor", sub: "precificando uma cesta de mercado fixa",
    body: `
      <p class="lede">Um <b>índice de preços</b> mede o custo de uma <b>cesta de mercado</b> fixa de bens e serviços em determinado ano em relação ao seu custo em um <b>ano-base</b>.</p>
      <div class="eq">índice de preços = custo da cesta neste ano ÷ custo no ano-base × 100</div>
      <p>O índice do ano-base é 100 por definição. A cesta mensal de uma família hipotética, com preços em três anos:</p>
      ${basketTable}
      <p>O índice do ano 2 é ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}: a cesta custa ${pc(M.INFL[1], 0)} a mais do que no ano-base. O do ano 3 é ${M.CPI[2].toFixed(0)}.</p>
      <p>O <b>índice de preços ao consumidor</b> (CPI), publicado mensalmente pelo BLS, mede os preços dos bens e serviços comprados por consumidores urbanos, um grupo que representa mais de 90% da população dos EUA. Sua base de referência é 1982–84 = 100, e os pesos da cesta vêm de pesquisas de gastos das famílias (atualizados todos os anos desde 2023).</p>
      <p>O <b>deflator do PIB</b> (2.6) é um índice diferente: abrange tudo o que está no PIB, incluindo investimento e compras do governo, e não as importações.</p>`,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "Uma cesta, três anos",
  },
  {
    kicker: '2.4', title: "A inflação, medida", sub: "a taxa de inflação, os salários reais e os vieses do CPI",
    body: `
      <p class="lede">A <b>taxa de inflação</b> é a variação percentual de um índice de preços de um período para o seguinte.</p>
      <div class="eq">taxa de inflação = (índice deste ano − índice do ano passado) ÷ índice do ano passado × 100</div>
      <p>Do ano 2 ao ano 3: (${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}. Não 4%: a variação é dividida pelo índice do ano anterior, não pelo do ano-base. <b>Deflação</b> é uma queda do nível de preços (inflação negativa); <b>desinflação</b> é a inflação diminuindo, mas ainda positiva.</p>
      <p>Um índice de preços transforma dólares <b>nominais</b> em dólares <b>reais</b> (dólares com o poder de compra do ano-base): valor real = valor nominal ÷ índice de preços × 100. Um trabalhador que ganhava US$${$n(M.WAGE.y1)} no ano 1 e US$${$n(M.WAGE.y3)} no ano 3 teve um aumento de ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)}, mas em dólares do ano 1 o salário do ano 3 é ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = US$${$n(M.REAL_WAGE)}: uma queda do <b>salário real</b>.</p>
      <p>O CPI tende a <b>superestimar</b> o aumento do custo de vida:</p>
      <ul><li><b>viés de substituição</b>: uma cesta fixa ignora que as pessoas compram menos do que fica mais caro;</li>
      <li><b>mudanças de qualidade</b>: parte de um preço mais alto pode comprar um produto melhor;</li>
      <li><b>novos bens</b>: produtos novos entram na cesta só com atraso.</li></ul>
      <p>O BLS trabalha em cada um deles, por exemplo usando, desde 1999, uma fórmula que permite a substituição dentro de categorias de itens (entre tipos de maçã, por exemplo).</p>`,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "Do ano 2 ao ano 3",
  },
  {
    kicker: '2.5', title: "Os custos da inflação", sub: "quem ganha e quem perde",
    body: `
      <p class="lede">A inflação que as pessoas esperam pode ser incorporada aos contratos; a inflação <b>inesperada</b> transfere poder de compra de algumas pessoas para outras.</p>
      <p>A <b>taxa de juros real</b> é o que um empréstimo rende em poder de compra: <b>taxa real = taxa nominal − inflação</b>. Um banco empresta US$${$n(L.amt)} a uma taxa nominal de ${L.i}%, com os dois lados esperando ${L.pe}% de inflação, ou seja, uma taxa real de ${M.EXP_REAL}%.</p>
      <p>Se a inflação for de ${L.hi}%, a taxa real é ${sgn(M.realRate(L.hi))}%: os US$${$n(L.amt * (1 + L.i / 100))} devolvidos compram apenas US$${$n(M.repaidReal(L.hi))} em bens de hoje. O <b>devedor ganha</b> e o <b>credor perde</b>. Se a inflação for ${L.lo}%, o credor ganha. A figura varia a inflação efetiva de ${L.lo}% a ${L.hi}%.</p>
      <p>Assim, a inflação inesperada <b>prejudica</b> credores, poupadores e pessoas com renda ou salários fixos, e <b>beneficia</b> devedores e quem tem renda que sobe com os preços. A <b>deflação</b> inesperada faz o oposto, aumentando o peso real das dívidas. Os benefícios da Social Security e alguns títulos são indexados a um índice de preços para proteger contra isso.</p>
      <p>Até a inflação esperada tem custos: <b>custos de menu</b> (mudar preços), <b>custos de sola de sapato</b> (esforço gasto para manter menos dinheiro em espécie) e <b>custos da unidade de conta</b> (a moeda se torna uma medida menos confiável, o que distorce contratos e impostos).</p>`,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "Um empréstimo e a inflação",
  },
  {
    kicker: '2.6', title: "PIB real e nominal", sub: "retirando o aumento dos preços",
    body: `
      <p class="lede">O <b>PIB nominal</b> avalia a produção aos preços do ano em que foi produzida; o <b>PIB real</b> a avalia aos preços de um ano-base, de modo que só muda quando a produção muda.</p>
      <p>O <b>deflator do PIB</b> é o índice de preços que liga os dois:</p>
      <div class="eq">deflator do PIB = PIB nominal ÷ PIB real × 100 &emsp; logo &emsp; PIB real = PIB nominal ÷ deflator × 100</div>
      <p>Uma economia hipotética, ano-base ${M.BASE + 1} (US$ bilhões):</p>
      ${gdpTable}
      <p>No ano-base, o deflator é 100 e o PIB real é igual ao nominal. Antes dele, os preços eram menores, então o PIB real fica <i>acima</i> do nominal; depois, abaixo.</p>
      <p>Do ano 3 ao ano 4, o PIB nominal subiu ${pc(G4)}, mas o PIB real <i>caiu</i> ${pc(-R4)}: todo o aumento foi de preços mais altos. O crescimento é medido em termos reais: a taxa de crescimento do PIB real = (este ano − ano passado) ÷ ano passado. A taxa de inflação pelo deflator no ano 4 é ${pc(M.DEFL[3] / M.DEFL[2] - 1)}.</p>
      <p>Dividido pela população, o PIB real per capita foi de US$${$n(PCAP[0])} para US$${$n(PCAP[4])} por pessoa ao longo dos cinco anos.</p>`,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "PIB nominal e real",
  },
  {
    kicker: '2.7', title: "O ciclo econômico", sub: "expansão, pico, recessão, vale",
    body: `
      <p class="lede">O PIB real não cresce de forma suave. Ele sobe e desce em torno de uma tendência de longo prazo, o <b>produto potencial</b>: o que a economia produz em pleno emprego.</p>
      <p>Um <b>ciclo econômico</b> tem quatro fases:</p>
      <ul><li><b>expansão</b>: PIB real subindo, desemprego caindo;</li>
      <li><b>pico</b>: o topo, onde a expansão termina;</li>
      <li><b>recessão</b> (contração): PIB real caindo, desemprego subindo;</li>
      <li><b>vale</b>: o fundo, onde a recuperação começa.</li></ul>
      <p>Uma regra prática comum chama de recessão dois trimestres consecutivos de queda do PIB real. As datas oficiais dos EUA vêm, em vez disso, do National Bureau of Economic Research, que define uma recessão como “uma queda significativa da atividade econômica que se espalha pela economia” e dura mais do que alguns meses, e que considera empregos, renda e gastos, além do PIB. Ele datou a recessão de 2007–09 de dezembro de 2007 a junho de 2009 (18 meses) e a recessão da COVID-19 de fevereiro a abril de 2020 (dois meses).</p>
      <p>Na economia hipotética da figura, o produto potencial cresce ${M.CY.trend} ao ano; o produto efetivo oscila em torno dele. As recessões (sombreadas) são mais curtas do que as expansões, como têm sido nos EUA desde a Segunda Guerra Mundial.</p>`,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "O PIB real em torno da tendência",
  },
  {
    kicker: '2.7', title: "Hiatos do produto e desemprego", sub: "abaixo do potencial, acima do potencial",
    body: `
      <p class="lede">O <b>hiato do produto</b> é o PIB real efetivo menos o produto potencial. Seu sinal mostra em que ponto do ciclo a economia está.</p>
      <p><b>Hiato negativo (recessivo)</b>: produto abaixo do potencial, em vermelho na figura. Há recursos ociosos: o desemprego cíclico é positivo e a taxa de desemprego fica acima da taxa natural. No vale, o hiato é de −${pc(-gapAtTrough / 100)} do potencial e o desemprego é de ${d1(uAtTrough)}%.</p>
      <p><b>Hiato positivo (inflacionário)</b>: produto acima do potencial, em azul. Trabalhadores e fábricas são usados com mais intensidade do que é sustentável; o desemprego fica abaixo da taxa natural (${d1(uAtPeak)}% no pico aqui, com um hiato de +${pc(gapAtPeak / 100)}), e os preços tendem a subir mais rápido.</p>
      <p>Em pleno emprego, o hiato é zero e o desemprego é igual à taxa natural. Na figura, cada ponto percentual de hiato move o desemprego ${1 / M.OKUN} ponto no sentido oposto, uma regra prática aproximada conhecida como lei de Okun.</p>
      <p>Em uma curva de possibilidades de produção, uma economia com hiato recessivo está <b>dentro</b> da curva: poderia produzir mais dos dois bens com o que já tem. O crescimento do produto potencial, com mais recursos ou tecnologia melhor, desloca a curva para fora (Capítulo 1).</p>`,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "Hiatos e desemprego",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "As famílias possuem os fatores de produção (trabalho, terra, capital, empreendedorismo). Elas vendem seus serviços no mercado de fatores e gastam a renda no mercado de produtos.", facts: () => [["gastar (C)", `US$${E.C} bilhões`], ["renda recebida", `US$${M.INC_SUM} bilhões`]] },
  firms: { text: "As empresas contratam fatores no mercado de fatores e vendem o que produzem no mercado de produtos. Sua receita é paga como salários, aluguéis, juros e lucros.", facts: () => [["receita das vendas finais", `US$${M.GDP} bilhões`]] },
  product: { text: "O mercado de produtos: bens e serviços vendidos a famílias, empresas (investimento), governo e estrangeiros.", facts: () => [["C + I + G + Xn", `US$${M.GDP} bilhões`]] },
  factor: { text: "O mercado de fatores (recursos): o trabalho recebe salários, a terra, aluguel, o capital, juros e a capacidade empresarial, lucro.", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `US$${r[2]} bilhões`]) },
  money: { text: "O fluxo monetário, no sentido horário: gasto → receita das empresas → pagamentos aos fatores → renda das famílias → gasto de novo.", facts: s => [["gasto até agora neste ano", `US$${$n(flowU(s) * M.GDP)} bilhões`], ["no ano", `US$${M.GDP} bilhões`]] },
  real: { text: "O fluxo real, no sentido contrário: bens e serviços vão das empresas para as famílias; trabalho, terra e capital vão das famílias para as empresas.", facts: () => [["PIB, o valor da produção final", `US$${M.GDP} bilhões`]] },
  gov: { text: "O governo arrecada impostos, compra bens e serviços (G, parte do PIB) e paga transferências (fora do PIB: nada é comprado).", facts: () => [['G', `US$${E.G} bilhões`], ['taxes', `US$${M.TAX} bilhões`], ['transfers', `US$${M.TRANSFER} bilhões`]] },
  world: { text: "O resto do mundo: as exportações são o gasto de estrangeiros com a nossa produção; as importações são o nosso gasto com a deles.", facts: () => [["exportações X", `US$${E.X} bilhões`], ["importações M", `US$${E.M} bilhões`], ["exportações líquidas", `US$${M.XN} bilhões`]] },
  chain: { text: "O preço de venda de cada empresa: cinza, o que ela comprou da etapa anterior (bens intermediários); vermelho, o seu valor adicionado.", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `vende US$${c[2]}, adiciona US$${M.VA[i]}`]) },
  vastack: { text: "As placas vermelhas, empilhadas: o valor adicionado em cada etapa soma o preço do bem final. Somar todas as vendas contaria o trigo três vezes.", facts: () => [["valor adicionado", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["todas as vendas (dupla contagem)", `$${M.ALL_SALES}`]] },
  spend: { text: "A abordagem das despesas: PIB = C + I + G + (X − M).", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `US$${r[2]} bilhões`]), ['GDP', `US$${M.GDP} bilhões`]] },
  income: { text: "A abordagem da renda: o que o gasto remunera, mais a depreciação e os impostos sobre a produção.", facts: () => [...M.INCOME.map(r => [r[1], `US$${r[2]} bilhões`]), ['total', `US$${M.INC_SUM} bilhões`]] },
  belt: { text: "As transações do ano, uma a uma. O PIB conta uma transação apenas se ela compra um bem ou serviço final novo, produzido no país neste ano.", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "não contabilizado"]] },
  bin: { text: "Contados no PIB: bens e serviços finais novos a preços de mercado, por quem os compra: famílias (C), empresas (I), governo (G), estrangeiros (X).", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "Fora do PIB, cada item por um motivo.", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "A população civil não institucionalizada com 16 anos ou mais: as pessoas que a pesquisa classifica. Cada figura representa 2 milhões de pessoas (hipotético).", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "Fora da força de trabalho: sem emprego e sem procurar. Estudantes, aposentados, donos de casa e desalentados.", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "Ocupados: trabalharam pelo menos uma hora por pagamento na semana da pesquisa, ou tinham emprego e estavam temporariamente ausentes. Quem trabalha meio período conta como ocupado.", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "Desempregados: sem emprego, disponíveis e que procuraram ativamente nas últimas quatro semanas (ou em dispensa temporária). Receber seguro-desemprego não é exigido.", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["taxa de desemprego", pc(l.rate)], ["taxa de participação", pc(l.lfpr, 0)]]; } },
  kinds: { text: "Friccional (escuro): entre empregos, procurando. Estrutural (claro): habilidades ou locais que não combinam com as vagas. Juntos formam a taxa natural.", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "A taxa natural: desemprego friccional + estrutural, a taxa no pleno emprego e no produto potencial.", facts: () => [["taxa natural", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "Desemprego cíclico: a taxa efetiva menos a taxa natural. Positivo na recessão (vermelho), negativo no auge (azul).", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["taxa de desemprego", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "A taxa atual, empilhada: friccional + estrutural + cíclico. Quando o cíclico é negativo, ele é retirado do topo (azul).", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "A cesta a preços do ano-base (azul). Seu custo é a régua: o índice é 100.", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "A mesma cesta aos preços do ano 2.", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["inflação desde o ano 1", pc(M.INFL[1])]] },
  year3: { text: "A mesma cesta a preços do ano 3. A gasolina ficou mais barata; a cesta como um todo, não.", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["inflação desde o ano 2", pc(M.INFL[2], 2)]] },
  baseline: { text: "O custo do ano-base, traçado ao longo: o índice de cada ano é o custo desse ano dividido por este, × 100.", facts: () => [["custo no ano-base", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "A taxa de juros real do empréstimo: a taxa nominal menos a inflação efetiva. Cada ponto de inflação tira um ponto.", facts: s => { const p = piNow(s); return [["inflação efetiva", `${p.toFixed(1)}%`], ["taxa real", `${sgn(M.realRate(p), 1)}%`], ["pagamento, em dólares de hoje", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "A taxa real esperada é a linha ao longo. Inflação acima dos 2% esperados deixa a taxa real abaixo dela (o tomador ganha, vermelho); abaixo de 2%, acima dela (o credor ganha, azul).", facts: () => [["taxa real esperada", `${M.EXP_REAL}%`]] },
  seesaw: { text: "Credor (azul) e tomador (vermelho): quem ganha com a surpresa na inflação sobe.", facts: s => { const p = piNow(s); return [["inflação efetiva − esperada", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "PIB nominal: a produção de cada ano a preços desse ano. Sobe com a produção e com os preços.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `US$${d1(M.NOM[i])} bilhões`]) },
  realgdp: { text: "PIB real: PIB nominal ÷ deflator × 100, a produção de cada ano a preços do ano-base.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `US$${M.REAL[i]} bilhões (deflator ${M.DEFL[i]})`]) },
  baseyear: { text: "O ano-base: o deflator é 100, então o PIB nominal e o real são iguais.", facts: () => [["ano-base", `${M.BASE + 1}`], ['GDP', `US$${M.REAL[M.BASE]} bilhões`]] },
  potential: { text: "Produto potencial: o PIB real quando o desemprego está na taxa natural. Cresce com os recursos e a tecnologia.", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "O PIB real efetivo, oscilando em torno da tendência: expansão até um pico, recessão até um vale e expansão de novo.", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["PIB real", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "Hiato do produto = efetivo − potencial. Vermelho, negativo: hiato recessivo. Azul, positivo: hiato inflacionário.", facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}% do potencial`]]; } },
  recessions: { text: "Cada recessão vai de um pico até o vale seguinte.", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "O desemprego se move contra o produto: acima da taxa natural (linha cinza) quando o produto está abaixo do potencial, abaixo dela quando está acima.", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["taxa natural", `${M.NATURAL.toFixed(1)}%`]]; } },
};

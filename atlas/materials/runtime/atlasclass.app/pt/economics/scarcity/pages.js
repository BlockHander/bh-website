// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["peixes (mil t)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["barcos sacrificados", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["País A", TR.A.wheat, TR.A.cloth], ["País B", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["horas por unidade", 'wheat', 'cloth'], [["País A", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["País B", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["custo de oportunidade", "de 1 trigo", "de 1 tecido"], [["País A", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["País B", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "sem comércio", "com comércio", 'gain'], [
  ["País A", `${TR.aut.A[0]} trigo, ${TR.aut.A[1]} tecido`, `${M.CONS.A[0]} trigo, ${M.CONS.A[1]} tecido`, `+${M.CONS.A[0] - TR.aut.A[0]} trigo, +${M.CONS.A[1] - TR.aut.A[1]} tecido`],
  ["País B", `${TR.aut.B[0]} trigo, ${TR.aut.B[1]} tecido`, `${M.CONS.B[0]} trigo, ${M.CONS.B[1]} tecido`, `+${M.CONS.B[0] - TR.aut.B[0]} trigo, +${M.CONS.B[1] - TR.aut.B[1]} tecido`]]);
const mktTable = tbl(["preço (US$ por xícara)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["quantidade demandada", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["quantidade ofertada", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["ambas se deslocam", 'P', 'Q'], [["demanda ↑, oferta ↑", '?', '↑'], ["demanda ↓, oferta ↓", '?', '↓'], ["demanda ↑, oferta ↓", '↑', '?'], ["demanda ↓, oferta ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Conceitos econômicos básicos", sub: "escassez, escolha, comércio e mercados",
    body: `
      <p class="lede">Nunca há o suficiente de tudo. A economia estuda como as pessoas escolhem o que fazer com o que têm.</p>
      <p>A figura mostra uma ilha hipotética que pode pescar ou construir barcos com os mesmos trabalhadores, terra e ferramentas. A curva reúne todas as melhores combinações que ela pode produzir. Percorra-a de A até F: cada mil toneladas extras de peixe custam barcos, e cada uma custa mais barcos que a anterior. As barras vermelhas à direita são esses custos, ${M.OC.join(', ')}: eles crescem.</p>
      <p>Essa única imagem contém o capítulo. Os recursos são <b>escassos</b>, então escolher uma coisa significa abrir mão de outra: seu <b>custo de oportunidade</b>. Pessoas e países diferentes têm custos de oportunidade diferentes, por isso ganham com a <b>especialização e a troca</b>. E, em um mercado, as escolhas de compradores e vendedores se encontram como <b>demanda</b> e <b>oferta</b> e se fixam em um preço.</p>
      <p>Esta é a Unidade 1 de AP Macroeconomics, 5–10% da seção de múltipla escolha. É curta, mas todas as unidades seguintes dependem dela: a demanda e a oferta agregadas (Unidade 3), o mercado monetário (Unidade 4) e o mercado de câmbio (Unidade 6) são desenhados e deslocados do mesmo modo que este capítulo desenha e desloca um mercado.</p>
    `,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "Cada peixe custa mais barcos",
  },
  {
    kicker: '1.1', title: "Escassez", sub: "recursos limitados, desejos ilimitados",
    body: `
      <p class="lede"><b>Escassez</b> significa que os desejos são ilimitados, mas os recursos para satisfazê-los são limitados. É por isso que toda escolha tem um custo.</p>
      <p>Os economistas dividem os recursos em quatro <b>fatores de produção</b>, cada um com seu próprio pagamento:</p>
      <ul>
        <li><b>Terra</b>: recursos naturais, de campos a estoques de peixes e petróleo. Paga-se <b>aluguel</b>.</li>
        <li><b>Trabalho</b>: esforço humano, físico e mental. Paga-se <b>salário</b>. Habilidades e educação são <b>capital humano</b>.</li>
        <li><b>Capital</b>: coisas feitas para fazer outras coisas: ferramentas, máquinas, edifícios. Paga-se <b>juros</b>. Dinheiro não é capital nesse sentido; ele compra capital.</li>
        <li><b>Empreendedorismo</b>: organizar os outros três e assumir o risco de um novo negócio. Paga-se <b>lucro</b>.</li>
      </ul>
      <p>A figura dá à ilha ${M.TOK.n} unidades de recursos. Cada uma trabalha na pesca ou na construção de barcos, não em ambas. Mover uma unidade para a pesca (vermelho) produz mais peixes e menos barcos. Seja qual for a divisão, a produção nunca alcança o que os ilhéus querem (cinza): ${M.WANT.fish} mil toneladas de peixe e ${M.WANT.boats} barcos. Essa diferença nunca se fecha. Isso é a escassez.</p>
      <p>Escassez não é pobreza: um país rico também a enfrenta, porque seus desejos crescem com seus meios. E também não é falta de produto, que é uma lacuna temporária de um mercado a um determinado preço (1.6).</p>
    `,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Recursos divididos de duas maneiras",
  },
  {
    kicker: '1.1', title: "Quem decide", sub: "sistemas econômicos e como os economistas debatem",
    body: `
      <p class="lede">Como os recursos são escassos, toda sociedade responde a três perguntas: <b>o que</b> produzir, <b>como</b> produzir e <b>para quem</b>.</p>
      <ul>
        <li>Em uma <b>economia de mercado</b>, indivíduos e empresas as respondem, por meio dos preços, com propriedade privada e troca voluntária. Em <i>A Riqueza das Nações</i> (1776), Adam Smith argumentou que pessoas que buscam seu próprio interesse nos mercados são levadas, como por uma <b>mão invisível</b>, a servir aos outros.</li>
        <li>Em uma <b>economia planificada</b>, o governo decide: ele é dono dos recursos e planeja a produção.</li>
        <li>Toda economia real é uma <b>economia mista</b>: principalmente mercados, com o governo fornecendo alguns bens, definindo regras e redistribuindo renda. As economias diferem na mistura.</li>
      </ul>
      <p>A <b>microeconomia</b> estuda as escolhas de famílias, empresas e mercados individuais; a <b>macroeconomia</b>, este curso, estuda a economia como um todo: produção total, desemprego, inflação, crescimento.</p>
      <p>Uma afirmação <b>positiva</b> diz o que é e pode ser testada: “um salário mínimo maior reduz o emprego de adolescentes.” Uma afirmação <b>normativa</b> diz o que deveria ser: “o salário mínimo deveria ser aumentado.” Palavras como <i>deveria</i>, <i>justo</i> ou <i>demais</i> marcam uma afirmação normativa.</p>
      <p>Os modelos econômicos também mantêm todo o resto constante, <b>ceteris paribus</b>, para ver uma causa de cada vez. Toda curva deste capítulo é desenhada assim.</p>
    `,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "O quê, como, para quem",
  },
  {
    kicker: '1.2', title: "Custo de oportunidade", sub: "a curva de possibilidades de produção",
    body: `
      <p class="lede">O <b>custo de oportunidade</b> de uma escolha é o valor da melhor alternativa seguinte à qual se renuncia.</p>
      <p>Uma <b>curva de possibilidades de produção</b> (PPC) mostra o máximo que uma economia pode produzir de dois bens, com seus recursos e sua tecnologia fixos e plenamente utilizados. A da ilha:</p>
      ${ppcTable}
      <p>Ir de C para D ganha 1 mil toneladas de peixe e custa ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} barcos. O custo de oportunidade desse peixe é ${M.OC[2]} barcos. Na volta, de D para C, o custo de oportunidade de cada um desses ${M.OC[2]} barcos é 1/${M.OC[2]} mil toneladas de peixe: um é o inverso do outro.</p>
      <p>A figura desenha cada passo: em azul, mais uma unidade de peixe; em vermelho, os barcos sacrificados. Entre dois pontos, o custo de oportunidade é a inclinação da curva (ignorando o sinal): o que cai no eixo vertical por unidade ganha no eixo horizontal.</p>
      <p>Os passos vermelhos crescem, ${M.OC.join(', ')}: é o <b>custo de oportunidade crescente</b>. Os primeiros recursos movidos para a pesca são os melhores nela e os piores na construção de barcos; os últimos são hábeis construtores navais, que pescam pouco e deixam muitos barcos por construir. Como os recursos não são igualmente adequados aos dois bens, a PPC é <b>arqueada para fora</b> (côncava em relação à origem).</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "Barcos sacrificados por peixe",
  },
  {
    kicker: '1.2', title: "Sobre, dentro e fora da curva", sub: "eficiência e custo constante",
    body: `
      <p class="lede">A posição de um ponto em relação à PPC mostra como a economia usa seus recursos.</p>
      <ul>
        <li><b>Sobre</b> a curva: <b>eficiência produtiva</b>. Produzir mais de um bem significa produzir menos do outro.</li>
        <li><b>Dentro</b> dela: <b>ineficiente</b>, ou com recursos <b>desempregados</b>. Em (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) a ilha poderia produzir ${M.STOPS[1].boats - M.STOPS[0].boats} barcos a mais sem custo em peixe. Uma recessão leva a economia a esse ponto; ela não desloca a curva.</li>
        <li><b>Fora</b> dela: <b>inalcançável</b> com os recursos e a tecnologia de hoje, como (${M.STOPS[2].fish}, ${M.STOPS[2].boats}). Crescimento ou comércio (1.3) podem alcançá-lo.</li>
      </ul>
      <p>Todo ponto da curva é produtivamente eficiente, mas não são igualmente bons. O único ponto que produz a combinação mais valorizada pela sociedade é <b>alocativamente eficiente</b>.</p>
      <p>Quando os recursos são igualmente bons nos dois bens, o custo de oportunidade é o mesmo em todos os passos e a PPC é uma <b>reta</b>: <b>custo de oportunidade constante</b>. No gráfico pequeno, cada unidade de peixe custa sempre ${M.LIN_OC} barcos, a inclinação da reta. As questões AP usam PPCs retas para vantagem comparativa (1.3); as curvas, para custo crescente.</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Atingível e não atingível",
  },
  {
    kicker: '1.2', title: "Deslocando a curva", sub: "crescimento econômico",
    body: `
      <p class="lede">O <b>crescimento econômico</b> é um deslocamento da PPC para fora: a economia pode produzir mais dos dois bens.</p>
      <p>A PPC é desenhada para recursos e tecnologia dados, então só uma mudança neles a desloca:</p>
      <ul>
        <li><b>Para fora</b>: mais recursos (força de trabalho maior, mais capital, novos recursos naturais), mais capital humano ou tecnologia melhor.</li>
        <li><b>Rotação</b>: tecnologia melhor para apenas um bem. Redes melhores deslocam para fora a extremidade do peixe; a extremidade dos barcos fica onde estava, pois a produção só de barcos não mudou. Mesmo assim a ilha agora pode ter mais barcos também: produzir seu peixe exige menos recursos, sobrando mais para os barcos.</li>
        <li><b>Para dentro</b>: recursos destruídos ou perdidos, por guerra, desastre natural ou emigração.</li>
      </ul>
      <p>Não deslocam a curva: desemprego e recessões (um ponto dentro da curva) e mudanças no que as pessoas querem (um movimento ao longo dela).</p>
      <p>A escolha de hoje desloca a curva de amanhã. Barcos são <b>bens de capital</b>; peixes são <b>bens de consumo</b>. Uma ilha que constrói mais barcos agora come menos agora, mas com mais barcos sua PPC se desloca mais para fora depois. Uma economia que escolhe mais bens de capital cresce mais rápido.</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Para fora, giro, para dentro",
  },
  {
    kicker: '1.3', title: "Vantagem comparativa", sub: "quem deve produzir o quê",
    body: `
      <p class="lede">Um produtor tem <b>vantagem comparativa</b> em um bem quando consegue produzi-lo a um custo de oportunidade menor que o de outro produtor. O comércio segue a vantagem comparativa, não a vantagem absoluta.</p>
      <p>Dois países hipotéticos, cada um usando todos os seus recursos (uma tabela de <b>produção</b>):</p>
      ${outTable}
      <p>O país A tem <b>vantagem absoluta</b> nos dois bens: com seus recursos produz mais de cada um. Isso não define quem deve produzir o quê. Os custos de oportunidade definem. A abre mão de ${TR.A.cloth} de tecido por ${TR.A.wheat} de trigo, então 1 de trigo lhe custa ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} de tecido. Com dados de produção, divida o <i>outro</i> bem pelo bem cujo custo você calcula (“outro sobre”).</p>
      ${ocTable}
      <p>A produz trigo mais barato (${g(M.OCW.A)} contra ${g(M.OCW.B)} de tecido): A tem a vantagem comparativa em trigo. B produz tecido mais barato (${g(M.OCC.B)} contra ${g(M.OCC.A)} de trigo): B a tem em tecido. Os custos de oportunidade são inversos, então cada país sempre tem vantagem comparativa em um bem (a menos que seus custos sejam iguais).</p>
      <p>Os mesmos fatos como uma tabela de <b>insumo</b>, as horas de que cada um precisa para uma unidade (dadas ${TR.hours} horas de trabalho):</p>
      ${inTable}
      <p>Menos horas é a vantagem absoluta. Agora divida as horas do próprio bem pelas do outro (“insumo: próprio sobre”): 1 de trigo custa a A ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} de tecido. As mesmas respostas.</p>
      <p>David Ricardo defendeu essa ideia em 1817 com a mesma reviravolta: Portugal precisava de menos homens que a Inglaterra tanto para o vinho quanto para o tecido, mas ambos ganhavam quando Portugal produzia vinho e a Inglaterra, tecido.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Absoluta e comparativa",
  },
  {
    kicker: '1.3', title: "Ganhos do comércio", sub: "especializar-se, comerciar e consumir além da curva",
    body: `
      <p class="lede">Quando cada país se especializa no bem de sua vantagem comparativa e eles comerciam, ambos podem consumir uma combinação fora de sua própria PPC.</p>
      <p>Sem comércio, cada país consome o que produz, um ponto na própria PPC: A em (${TR.aut.A.join(', ')}), B em (${TR.aut.B.join(', ')}), trigo primeiro. Juntos: ${TR.aut.A[0] + TR.aut.B[0]} de trigo e ${TR.aut.A[1] + TR.aut.B[1]} de tecido.</p>
      <p>Agora A produz só trigo (${TR.A.wheat}) e B só tecido (${TR.B.cloth}). Juntos: ${TR.A.wheat} de trigo e ${TR.B.cloth} de tecido, mais de ambos. A envia a B ${TR.sent} de trigo por ${M.GOT} de tecido: ${TR.terms} de tecido por trigo.</p>
      ${gainTable}
      <p>Cada ponto vermelho sai da PPC de seu país. A sozinho poderia produzir apenas ${M.onPPC('A', M.CONS.A[1])} de trigo com ${M.CONS.A[1]} de tecido; B apenas ${M.onPPC('B', M.CONS.B[1])}.</p>
      <p>Os <b>termos de troca</b>, o preço de um bem em termos do outro, devem ficar entre os dois custos de oportunidade, aqui entre ${g(M.OCW.A)} e ${g(M.OCW.B)} de tecido por trigo. A ${TR.terms}, A recebe mais tecido por seu trigo do que os ${g(M.OCW.A)} a que renunciaria produzindo o tecido ele mesmo, e B paga menos que os ${g(M.OCW.B)} de tecido que esse trigo lhe custaria em casa. Fora dessa faixa, um país preferiria produzir o bem por conta própria.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Ambos consomem além de suas curvas",
  },
  {
    kicker: '1.4', title: "Reivindicação", sub: "a lei da demanda",
    body: `
      <p class="lede">A <b>demanda</b> é quanto os compradores estão dispostos e aptos a comprar a cada preço, mantidas as demais condições. A <b>lei da demanda</b>: quando o preço sobe, a quantidade demandada cai.</p>
      <p>Um mercado hipotético de café, com a quantidade em milhares de xícaras por dia:</p>
      ${mktTable}
      <p>A curva de demanda é decrescente por três razões:</p>
      <ul>
        <li><b>Efeito substituição</b>: um preço mais alto torna outros bens relativamente mais baratos, e os compradores passam a eles.</li>
        <li><b>Efeito renda</b>: um preço mais alto faz a mesma renda comprar menos.</li>
        <li><b>Utilidade marginal decrescente</b>: cada xícara extra traz menos satisfação que a anterior, então os compradores pagam menos por mais.</li>
      </ul>
      <p>Na figura, o preço se move primeiro, de ${usd(LO)} para ${usd(HI)}: o ponto desliza <b>ao longo</b> da curva. É uma <b>variação da quantidade demandada</b>, de ${M.qd(LO)} para ${M.qd(HI)}. Uma mudança no preço do próprio bem nunca desloca sua curva de demanda.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "Ao longo da curva, depois deslocada",
  },
  {
    kicker: '1.4', title: "Deslocando a demanda", sub: "uma mudança na demanda",
    body: `
      <p class="lede">Uma <b>variação da demanda</b> desloca a curva inteira: a cada preço, os compradores querem mais (direita) ou menos (esquerda). Só uma mudança em algo diferente do preço do próprio bem faz isso.</p>
      <p>Os <b>determinantes da demanda</b>:</p>
      <ul>
        <li><b>Gostos</b> e preferências: um relatório dizendo que o café faz bem desloca a demanda para a direita.</li>
        <li><b>Renda</b>: para um <b>bem normal</b>, mais renda aumenta a demanda; para um <b>bem inferior</b> (passagens de ônibus, marcas de loja), mais renda a diminui.</li>
        <li><b>Preços de bens relacionados</b>: a alta do preço de um <b>substituto</b> (chá) aumenta a demanda por café; a alta do preço de um <b>complemento</b> (doces, cafeteiras) a diminui.</li>
        <li><b>Expectativas</b>: compradores que esperam alta de preços ou de sua renda compram mais agora.</li>
        <li><b>Número de compradores</b>: mais pessoas no mercado, mais demanda.</li>
      </ul>
      <p>Na figura, o preço fica em ${usd(E0.P)} e a própria curva se move, ${M.ALONG.shift} mil xícaras para a direita e depois para a esquerda: a quantidade a ${usd(E0.P)} vai de ${E0.Q} para ${M.qd(E0.P, M.ALONG.shift)} e depois para ${M.qd(E0.P, -M.ALONG.shift)}.</p>
      <p>Não misture os termos. “Demanda” é a curva inteira; “quantidade demandada” é um ponto nela. Uma mudança de preço causa uma variação da quantidade demandada; um determinante causa uma variação da demanda.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "A própria curva se move",
  },
  {
    kicker: '1.5', title: "Oferta", sub: "a lei da oferta e o que a desloca",
    body: `
      <p class="lede">A <b>oferta</b> é a quantidade que os vendedores estão dispostos e aptos a vender a cada preço, mantidas as demais condições constantes. A <b>lei da oferta</b>: quando o preço sobe, a quantidade ofertada aumenta.</p>
      <p>Um preço maior torna cada xícara mais lucrativa e cobre o custo mais alto de produzir mais: produzir uma quantidade extra geralmente custa mais por unidade (custo marginal crescente), como mostrou a FPP arqueada para fora. Por isso a curva de oferta tem inclinação positiva. Na figura, um aumento de preço de ${usd(LO)} para ${usd(HI)} eleva a quantidade ofertada de ${M.qs(LO)} para ${M.qs(HI)}: um movimento ao longo da curva.</p>
      <p>Os <b>determinantes da oferta</b> deslocam a curva inteira:</p>
      <ul>
        <li><b>Preços dos insumos</b>: grãos de café mais caros ou salários mais altos deslocam a oferta para a esquerda.</li>
        <li><b>Tecnologia</b> e produtividade: uma máquina mais rápida a desloca para a direita.</li>
        <li><b>Número de vendedores</b>: mais cafés, mais oferta.</li>
        <li><b>Impostos e subsídios</b>: um imposto sobre cada unidade desloca a oferta para a esquerda; um subsídio, para a direita. A regulação, que eleva os custos, faz o mesmo que o imposto.</li>
        <li><b>Expectativas</b> dos vendedores: se esperam um preço maior mais tarde, podem reter a oferta agora.</li>
        <li><b>Preços de outros bens</b> que o vendedor poderia produzir: se o chá paga melhor, um café oferta menos café.</li>
      </ul>
      <p>Um deslocamento para a direita é um <b>aumento da oferta</b>: oferta-se mais a cada preço. No gráfico, isso também é para <i>baixo</i>: cada quantidade passa a ser ofertada a um preço menor. Diga “direita” e “esquerda”, nunca “para cima”, para evitar confusão.</p>`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "Oferta, ao longo da curva e deslocada",
  },
  {
    kicker: '1.6', title: "Equilíbrio de mercado", sub: "escassez, excedente e o preço que equilibra o mercado",
    body: `
      <p class="lede">Um mercado está em <b>equilíbrio</b> no preço em que a quantidade demandada é igual à quantidade ofertada. Aí, o mercado se esvazia.</p>
      <p>No mercado de café, isso é <i>P</i>* = ${usd(E0.P)} e <i>Q</i>* = ${E0.Q} mil xícaras: na tabela, em ${usd(E0.P)}, ambas são ${E0.Q}.</p>
      <p>Se o preço for mantido em qualquer outro valor, o mercado está em <b>desequilíbrio</b>:</p>
      <ul>
        <li><b>Acima</b> do equilíbrio, em ${usd(HI)}: os vendedores oferecem ${M.qs(HI)}, mas os compradores levam ${M.qd(HI)}. Há um <b>excedente</b> de ${M.qs(HI) - M.qd(HI)}: café não vendido. Os vendedores baixam o preço.</li>
        <li><b>Abaixo</b> dele, em ${usd(LO)}: os compradores querem ${M.qd(LO)}, mas os vendedores oferecem ${M.qs(LO)}. Há uma <b>escassez</b> de ${M.qd(LO) - M.qs(LO)}: filas e prateleiras vazias. Os compradores elevam o preço.</li>
      </ul>
      <p>A barra vermelha é a diferença, medida na horizontal, em quantidade; a seta é a pressão sobre o preço. De qualquer modo, o preço é empurrado para ${usd(E0.P)} e a diferença se fecha. Um preço máximo legal abaixo do equilíbrio (um <b>preço teto</b>) mantém a escassez; um preço mínimo legal acima dele (um <b>preço piso</b>) mantém o excedente.</p>
      <p>A quantidade realmente vendida é a menor das duas: em ${usd(HI)} só se compram ${M.qd(HI)}, e em ${usd(LO)} só se vendem ${M.qs(LO)}.</p>`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "O preço mantido fora do equilíbrio",
  },
  {
    kicker: '1.6', title: "Mudanças no equilíbrio", sub: "uma curva se desloca",
    body: `
      <p class="lede">Quando a demanda ou a oferta se desloca, o equilíbrio se move ao longo da outra curva até um novo preço e uma nova quantidade.</p>
      <p>Resolva em três passos e faça o gráfico: (1) qual curva se desloca e por quê; (2) em que sentido; (3) leia a nova interseção e compare com a antiga. Nomeie os eixos <i>P</i> e <i>Q</i>, as curvas D e S, o equilíbrio antigo <i>P</i><sub>1</sub>, <i>Q</i><sub>1</sub> e o novo <i>P</i><sub>2</sub>, <i>Q</i><sub>2</sub>, com uma seta para o deslocamento.</p>
      <ul>
        <li>A demanda <b>aumenta</b> (direita): <i>P</i> ↑, <i>Q</i> ↑. Aqui, mil xícaras ${M.SHIFT.by}: ${usd(E0.P)} → ${usd(SE[0].P)}, ${E0.Q} → ${SE[0].Q}.</li>
        <li>A demanda <b>diminui</b> (esquerda): <i>P</i> ↓, <i>Q</i> ↓: ${usd(SE[1].P)}, ${SE[1].Q}.</li>
        <li>A oferta <b>aumenta</b> (direita): <i>P</i> ↓, <i>Q</i> ↑: ${usd(SE[2].P)}, ${SE[2].Q}.</li>
        <li>A oferta <b>diminui</b> (esquerda): <i>P</i> ↑, <i>Q</i> ↓: ${usd(SE[3].P)}, ${SE[3].Q}.</li>
      </ul>
      <p>Deslocamentos da demanda movem preço e quantidade no <i>mesmo</i> sentido; deslocamentos da oferta os movem em sentidos <i>opostos</i>.</p>
      <p>Cuidado com a armadilha: quando a demanda aumenta, o preço sobe e os vendedores ofertam mais. Isso é um movimento <i>ao longo</i> da curva de oferta, um aumento da quantidade ofertada, não um aumento da oferta. A curva de oferta não se deslocou.</p>`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "O equilíbrio se desloca",
  },
  {
    kicker: '1.6', title: "Quando as duas curvas se deslocam", sub: "uma mudança é certa, a outra é indeterminada",
    body: `
      <p class="lede">Quando a demanda e a oferta se deslocam juntas, uma entre o preço e a quantidade tem sentido certo; a outra depende de qual deslocamento é maior e é <b>indeterminada</b> sem os tamanhos.</p>
      ${dblTable}
      <p>Considere cada deslocamento separadamente. Demanda em alta eleva <i>P</i> e <i>Q</i>; oferta em alta reduz <i>P</i> e eleva <i>Q</i>. Os dois empurram <i>Q</i> para cima, então <i>Q</i> sobe com certeza. Eles puxam <i>P</i> em sentidos opostos, então <i>P</i> pode ir para qualquer lado.</p>
      <p>A figura roda cada caso duas vezes. Com a demanda se deslocando ${M.DBL.big} e a oferta ${M.DBL.small}, e depois o contrário. No primeiro caso, <i>Q</i> sobe para ${DE[0][0].Q} nas duas vezes, mas <i>P</i> vai para ${usd(DE[0][0].P)} e depois para ${usd(DE[0][1].P)}: primeiro sobe, depois desce.</p>
      <p>Numa prova, uma resposta que afirma uma mudança definida na variável indeterminada está errada. Se a questão não dá os tamanhos, a resposta certa diz “indeterminada” ou “não pode ser determinada”.</p>`,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "Quatro deslocamentos duplos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "quantidade demandada" : "quantidade ofertada", q.toFixed(0)], ["curva deslocada em", `${f(a.shift, 0)} mil xícaras`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "A curva de possibilidades de produção: o máximo de barcos que a ilha consegue construir para cada quantidade de peixe pescado, com recursos e tecnologia fixos e plenamente empregados. Arqueada para fora, porque cada peixe extra custa mais barcos.", facts: () => M.TABLE.map(p => [p.name, `${p.fish} peixes, ${p.boats} barcos`]) },
  stairs: { text: "Entre cada par de pontos da tabela: mais uma unidade de peixe (azul) e os barcos sacrificados por ela (vermelho). Os degraus vermelhos aumentam: custo de oportunidade crescente.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "A combinação que a ilha escolhe, movendo-se ao longo da curva. Todo ponto nela é produtivamente eficiente: mais peixe significa menos barcos.", facts: s => [['fish', `${f(px(s), 1)} mil t`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "O custo de oportunidade de cada mil toneladas extras de peixe, em barcos. Cada um é maior que o anterior: os recursos movidos por último são os piores na pesca.", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "Os dois usos possíveis dos recursos da ilha. Cada unidade trabalha em um ou no outro: para fazer mais de um, é preciso tirar recursos do outro.", facts: s => [["na pesca", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["na construção de barcos", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "Os quatro fatores de produção: terra (ladrilhos), trabalho (cilindros), capital (cubos) e empreendedorismo (cones). O que está em movimento é vermelho.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "O que os recursos produzem: peixe, pelos que estão na pesca; barcos, pelos demais. Mais de um sempre significa menos do outro.", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} mil t`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "O que os ilhéus gostariam de ter. Nenhuma divisão dos recursos chega lá: os desejos superam os recursos. Isso é escassez.", facts: () => [["peixes desejados", `${M.WANT.fish} mil t (máximo possível ${M.MAXF})`], ["barcos desejados", `${M.WANT.boats} (máximo possível ${M.MAXB})`]] },
  effcurve: { text: "A FPP e as combinações atingíveis sobre ela ou dentro dela (sombreadas). Fora dela, é inatingível com os recursos e a tecnologia de hoje.", facts: () => [["só peixes", `${M.MAXF} mil t`], ["só barcos", `${M.MAXB}`]] },
  mover: { text: "Um ponto de produção. Dentro: recursos ociosos ou mal usados. Sobre a curva: eficiente. Fora: inatingível por ora.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "Uma FPP reta: recursos igualmente bons nos dois bens, então cada unidade de peixe custa o mesmo número de barcos.", facts: () => [["custo de oportunidade de 1 peixe", `${M.LIN_OC} boats`], ["de 1 barco", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "A FPP com os recursos e a tecnologia de hoje.", facts: () => [["só peixes", `${M.MAXF}`], ["só barcos", `${M.MAXB}`]] },
  ppc1: { text: "A FPP após uma mudança nos recursos ou na tecnologia. Para fora: crescimento. Uma rotação: tecnologia para um dos bens. Para dentro: recursos perdidos.", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["só peixes", f(M.MAXF * g0.kx, 1)], ["só barcos", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `A FPP reta do país A: ${TR.A.wheat} de trigo ou ${TR.A.cloth} de tecido. Ele tem a vantagem absoluta nos dois e a vantagem comparativa no trigo.`, facts: () => [["1 trigo custa", `${g(M.OCW.A)} cloth`], ["1 tecido custa", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `A FPP reta do país B: ${TR.B.wheat} de trigo ou ${TR.B.cloth} de tecido. Sua vantagem comparativa é o tecido.`, facts: () => [["1 trigo custa", `${g(M.OCW.B)} cloth`], ["1 tecido custa", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "O que cada país consome. Cinza: sem comércio, sobre a própria FPP. Vermelho: especializando-se e depois comerciando, ele termina além da sua FPP.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} trigo, ${t.A[1].toFixed(0)} tecido`], ['B', `${t.B[0].toFixed(0)} trigo, ${t.B[1].toFixed(0)} tecido`]]; } },
  crates: { text: `A troca: A envia ${TR.sent} de trigo; B envia ${M.GOT} de tecido em troca.`, facts: () => [['terms', `${TR.terms} de tecido por trigo`], ["A envia", `${TR.sent} wheat`], ["B envia", `${M.GOT} cloth`]] },
  terms: { text: "A faixa de termos de troca que os dois aceitam: entre os custos de oportunidade do trigo nos dois países. O ponto vermelho é o preço em que concordam.", facts: () => [["custo do trigo para A", `${g(M.OCW.A)} cloth`], ["custo do trigo para B", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `A demanda original por café: Qd = ${M.MK.d0} − ${M.MK.dp}P.`, facts: () => [["a US$ 2", `${M.qd(2)}`], ["a US$ 4", `${M.qd(4)}`]] },
  demand1: { text: "A demanda agora. Uma mudança em um determinante (gostos, renda, preços de bens relacionados, expectativas, número de compradores) a desloca; uma mudança no preço não.", facts: alongFacts('demand', true) },
  demandpt: { text: "Preço e quantidade demandada: um ponto da curva de demanda.", facts: alongFacts('demand', true) },
  supply0: { text: `A oferta original de café: Qs = ${M.MK.sp}P − ${-M.MK.s0}.`, facts: () => [["a US$ 2", `${M.qs(2)}`], ["a US$ 4", `${M.qs(4)}`]] },
  supply1: { text: "A oferta agora. Uma mudança nos preços dos insumos, na tecnologia, no número de vendedores, nos impostos ou subsídios, nas expectativas ou nos preços de outros bens a desloca.", facts: alongFacts('supply', false) },
  supplypt: { text: "Preço e quantidade ofertada: um ponto da curva de oferta.", facts: alongFacts('supply', false) },
  mkt: { text: "Demanda e oferta no mercado de café.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} mil xícaras`]] },
  eqpt: { text: "Equilíbrio: o único preço em que a quantidade demandada é igual à quantidade ofertada.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "No preço mantido, a diferença entre a quantidade demandada e a ofertada: um excedente acima do equilíbrio, uma escassez abaixo. A seta é a pressão sobre o preço.", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "O preço mantido e onde ele encontra cada curva: a quantidade demandada e a quantidade ofertada.", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "As curvas e o equilíbrio antes do deslocamento.", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "Demanda: em vermelho enquanto se desloca.", facts: s => [["deslocada em", `${f(sh(s).a, 0)} mil xícaras`]] },
  sshift: { text: "Oferta: em vermelho enquanto se desloca.", facts: s => [["deslocada em", `${f(sh(s).b, 0)} mil xícaras`]] },
  neweq: { text: "O equilíbrio, deslizando ao longo da curva que não se deslocou até onde as duas se cruzam agora.", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}: ${M.dblSure[i]} Demanda em vermelho, oferta em azul; cada deslocamento é rodado duas vezes, com a demanda se deslocando mais e depois a oferta.`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["demanda final", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["oferta final", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["bicicletas (centenas)", ...T.map(p => p.bikes)], ["pão (mil pães)", ...T.map(p => p.bread)], ["pão sacrificado", '–', ...M.OC]]);
const shapeTable = tbl(["pão sacrificado a cada 100 bicicletas", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["toneladas, todos os recursos em um só bem", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["custo de oportunidade", "de 1 tonelada de milho", "de 1 tonelada de aço"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "sem comércio", "com comércio", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} milho, ${a[1]} aço`, `${c[0]} milho, ${c[1]} aço`, `+${c[0] - a[0]} milho, +${c[1] - a[1]} aço`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["benefício total", ...M.TB], ["custo total", ...M.TC], ["benefício líquido", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["benefício marginal", ...M.MB], ["custo marginal", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["utilidade total", ...M.TUX], ["utilidade marginal", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["MU dos tacos", ...M.MUX.slice(0, M.NX)], [`MU por $ (÷ ${M.PX})`, ...M.MUPX], ["MU das vitaminas", ...M.MUY], [`MU por $ (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Conceitos econômicos básicos", sub: "escassez, escolha e a margem",
    body: `
      <p class="lede">Nunca há o suficiente de tudo, então toda escolha sacrifica alguma coisa. A microeconomia estuda essas escolhas: como pessoas, firmas e mercados decidem o que fazer com o que têm.</p>
      <p>A figura mostra a ferramenta em que todo este curso se apoia. Uma cidade hipotética está decidindo quantas equipes de limpeza contratar. Cada equipe extra acrescenta menos à cidade que a anterior (azul: ${M.MB.join(', ')} mil dólares por mês) e custa mais (vermelho: ${M.MC.join(', ')}). Considere uma de cada vez: contrate enquanto o benefício extra cobrir o custo extra. Isso dá ${M.QSTAR} equipes. A ${M.QSTAR + 1}ª acrescentaria $${M.MB[M.QSTAR]} mil e custaria $${M.MC[M.QSTAR]} mil.</p>
      <p>O capítulo constrói essa ideia aos poucos. Os recursos são <b>escassos</b>, então escolher uma coisa tem um <b>custo de oportunidade</b>, desenhado como uma <b>fronteira de possibilidades de produção</b>. Produtores diferentes têm custos de oportunidade diferentes, então ganham ao <b>se especializar e comerciar</b>. E uma decisão racional pesa custos contra benefícios, <b>na margem</b>: mais uma equipe, mais um taco, mais um dólar.</p>
      <p>Esta é a Unidade 1 de AP Microeconomics, 12–15% da seção de múltipla escolha. Toda unidade seguinte usa sua regra marginal: as firmas produzem onde a receita marginal é igual ao custo marginal (Unidades 3 e 4), contratam onde o produto da receita marginal de um trabalhador é igual ao custo marginal do recurso (Unidade 5), e a sociedade fica melhor onde o benefício social marginal é igual ao custo social marginal (Unidade 6).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "Mais uma equipe, ou não",
  },
  {
    kicker: '1.1', title: "Escassez", sub: "recursos limitados, desejos ilimitados",
    body: `
      <p class="lede"><b>Escassez</b>: os desejos e as necessidades da sociedade são maiores que os recursos disponíveis para atendê-los. Como os recursos são escassos, usá-los de um jeito significa não usá-los de outro. Toda escolha é um <b>trade-off</b>.</p>
      <p>Os recursos são os <b>fatores de produção</b>, cada um remunerado com seu próprio tipo de renda:</p>
      <ul>
        <li><b>Terra</b>: recursos naturais, de terras agrícolas a água e minerais. Remunerada com <b>aluguel</b>.</li>
        <li><b>Trabalho</b>: esforço humano, físico e mental. Remunerado com <b>salários</b>. As habilidades e o treinamento dos trabalhadores são o <b>capital humano</b>.</li>
        <li><b>Capital</b>: bens feitos para fazer outros bens: fornos, máquinas, prédios. Remunerado com <b>juros</b>. Aqui, dinheiro não é capital; ele compra capital.</li>
        <li><b>Empreendedorismo</b>: combinar os outros fatores e assumir o risco de um negócio. Remunerado com <b>lucro</b>.</li>
      </ul>
      <p>A figura dá a uma cidade hipotética ${M.RES.n} unidades de recursos. Cada unidade trabalha na padaria ou na fábrica de bicicletas, nunca nas duas: mova uma para as bicicletas (vermelho) e o pão diminui. Seja qual for a divisão, a produção nunca alcança o que as pessoas querem (cinza): ${M.WANT.bread} mil pães e ${M.WANT.bikes} centenas de bicicletas, quando o máximo que a cidade consegue produzir é ${M.MAXY} e ${M.MAXX}.</p>
      <p>A maioria dos fatores é escassa, mas nem todo recurso é. A receita do pão é <b>conhecimento estabelecido</b>: a padaria que a usa deixa tudo dela para a fábrica de bicicletas e para todos os outros. O conhecimento é <b>não rival</b>, então não precisa ser escasso. A folha azul está nas duas lojas ao mesmo tempo.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Recursos divididos de duas maneiras",
  },
  {
    kicker: '1.2', title: "Alocação de recursos e sistemas econômicos", sub: "o quê, como e para quem",
    body: `
      <p class="lede">Os recursos escassos precisam ser alocados. Toda sociedade responde a três perguntas: <b>o que</b> produzir de bens e serviços, <b>como</b> produzi-los e <b>quem</b> os consome.</p>
      <p>As respostas dependem de seu <b>sistema econômico</b>. Cada sistema tem suas próprias instituições e seu próprio modo de coordenar quem faz o quê com os recursos e quem fica com a produção:</p>
      <ul>
        <li><b>Economia planificada</b>: o governo é dono da maior parte dos recursos e decide por meio de um plano central. Na União Soviética, um órgão de planejamento, o Gosplan, fixava metas de produção para as fábricas. O plano coordena.</li>
        <li><b>Economia de mercado</b>: indivíduos e firmas decidem, com propriedade privada e troca voluntária. Os preços coordenam: um preço em alta diz aos produtores para produzir mais e aos compradores para usar menos. Ninguém precisa planejar.</li>
        <li><b>Economia mista</b>: os mercados decidem a maioria das coisas, e o governo oferece alguns bens, define regras e redistribui renda. Toda economia real é mista; elas diferem na mistura.</li>
      </ul>
      <p>Na figura, cada barra é uma das três perguntas: cinza onde um plano responde, azul onde os preços respondem. O marcador vermelho vai da economia planificada à de mercado. Na economia mista as barras diferem: um governo que redistribui renda guarda mais de ‘para quem’ para si do que de ‘como’.</p>
      <p>O resto deste curso estuda como os mercados respondem às três perguntas e quando as respondem mal (Unidade 6).</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "Plano ou preços",
  },
  {
    kicker: '1.3', title: "A curva de possibilidades de produção", sub: "custo de oportunidade, desenhado",
    body: `
      <p class="lede">O <b>custo de oportunidade</b> de uma escolha é o valor da melhor alternativa seguinte a que se renuncia. Uma <b>fronteira de possibilidades de produção</b> (PPC) mostra o trade-off entre dois bens.</p>
      <p>A PPC mostra o máximo que uma economia consegue produzir de dois bens quando todos os seus recursos são usados, com recursos e tecnologia fixos. A da cidade, em centenas de bicicletas e milhares de pães por semana:</p>
      ${ppcTable}
      <p>Passar de C para D ganha 1 centena de bicicletas e custa ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} mil pães. Esse pão é o custo de oportunidade das bicicletas. Voltando de D para C, cada mil pães custa 1/${M.OC[2]} de uma centena de bicicletas, isto é, ${g(100 / M.OC[2])} bicicletas. Cada custo de oportunidade é o inverso do outro.</p>
      <p>A figura desenha cada passo: azul, cem bicicletas a mais; vermelho, o pão sacrificado. Entre dois pontos, o custo de oportunidade é a inclinação da curva, sem o sinal de menos: a variação no eixo vertical por unidade no horizontal.</p>
      <p>O custo de oportunidade não precisa ser dinheiro. Escolher mais de um bem significa ter menos do outro, então até uma escolha gratuita tem custo. Os pontos sobre a curva mostram a <b>escassez</b>: a cidade não pode ter mais dos dois.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "Pão sacrificado a cada cem bicicletas",
  },
  {
    kicker: '1.3', title: "Eficiente e ineficiente", sub: "sobre, dentro e fora da curva",
    body: `
      <p class="lede">A posição de um ponto em relação à PPC diz quão bem a economia usa seus recursos.</p>
      <ul>
        <li><b>Sobre</b> a curva: <b>eficiente na produção</b>. Todos os recursos estão em uso, então mais de um bem significa menos do outro.</li>
        <li><b>Dentro</b> dela: <b>ineficiente</b>. Os recursos estão <b>subutilizados</b>: desempregados ou usados onde rendem pior. Em (${M.STOPS[0].bikes}, ${M.STOPS[0].bread}) a cidade poderia assar ${M.STOPS[1].bread - M.STOPS[0].bread} mil pães a mais sem abrir mão de uma única bicicleta. Dentro da curva, mais de um bem não tem custo de oportunidade.</li>
        <li><b>Fora</b> dela: <b>inatingível</b> com os recursos e a tecnologia da cidade, como (${M.STOPS[2].bikes}, ${M.STOPS[2].bread}). Com ${M.STOPS[2].bikes} centenas de bicicletas, ela só consegue produzir ${M.bread(M.STOPS[2].bikes)} mil pães. O crescimento (1.3) ou o comércio (1.4) podem levá-la até lá.</li>
      </ul>
      <p>Os pontos sobre a curva são todos eficientes na produção, mas não são igualmente desejados. O ponto que gera a combinação que a sociedade mais valoriza é <b>eficiente na alocação</b>. A PPC sozinha não diz qual é: isso exige saber o que as pessoas querem, algo que os mercados revelam (Unidade 2).</p>
      <p>Um aumento do desemprego move a economia para dentro de sua PPC; não desloca a curva. Os recursos continuam lá, só ociosos.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Atingível e não atingível",
  },
  {
    kicker: '1.3', title: "O formato da curva", sub: "custo constante, crescente ou decrescente",
    body: `
      <p class="lede">O formato de uma PPC mostra como seus custos de oportunidade mudam: constantes, crescentes ou decrescentes.</p>
      <p>A figura desenha três economias que podem produzir, cada uma, ${M.MAXY} mil pães ou ${M.MAXX} centenas de bicicletas, e cada ponto é percorrido um passo de cada vez:</p>
      ${shapeTable}
      <ul>
        <li><b>Custo de oportunidade constante</b>: uma reta. Cada cem bicicletas custa sempre ${M.SHAPES[0].oc[0]} mil pães, a inclinação da reta. Os recursos são igualmente bons nos dois bens. As questões de vantagem comparativa (1.4) usam PPCs retas.</li>
        <li><b>Custo de oportunidade crescente</b>: arqueada para fora, <i>côncava</i> em relação à origem, o caso usual. Os primeiros recursos movidos para as bicicletas são os melhores em bicicletas e os piores em panificação; os últimos são mestres padeiros que fazem poucas bicicletas e deixam muito pão por assar. Os recursos <b>não são igualmente adequados</b> aos dois bens.</li>
        <li><b>Custo de oportunidade decrescente</b>: arqueada para dentro, <i>convexa</i> em relação à origem. Cada unidade extra custa menos que a anterior, como quando produzir mais de um bem torna seus produtores melhores nele. É raro na prática, mas a prova pode desenhá-lo.</li>
      </ul>
      <p>Para ler o formato, calcule o custo de oportunidade de cada passo a partir da tabela. Se os passos são iguais, a PPC é reta; se crescem, é arqueada para fora; se diminuem, é arqueada para dentro.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "Reta, arqueada para fora, arqueada para dentro",
  },
  {
    kicker: '1.3', title: "Crescimento e contração", sub: "deslocando a curva",
    body: `
      <p class="lede">O <b>crescimento econômico</b> é um deslocamento da PPC para fora: a economia pode produzir mais dos dois bens. Um deslocamento para dentro é uma <b>contração</b>.</p>
      <p>A PPC é desenhada para fatores de produção e tecnologia dados, então só uma mudança neles a desloca:</p>
      <ul>
        <li><b>Para fora</b>: mais recursos (uma força de trabalho maior, mais capital, novas terras ou minerais), mais capital humano, ou melhor produtividade e tecnologia para os dois bens.</li>
        <li><b>Rotação para fora</b>: melhor tecnologia para um só bem. Um soldador de quadros mais rápido move para fora a ponta das bicicletas; a ponta do pão fica, já que uma cidade só de pão não faz mais pão. Ainda assim, a cidade agora pode ter mais dos dois: suas bicicletas usam menos recursos, o que deixa mais para a padaria.</li>
        <li><b>Rotação para dentro</b>: uma perda que atinge um só bem, como quando uma enchente arruína as terras agrícolas e só a ponta do pão se move para dentro.</li>
        <li><b>Para dentro</b>: recursos perdidos em geral, por guerra, desastre ou emigração.</li>
      </ul>
      <p>Não são fatores de deslocamento: o desemprego (um ponto dentro da curva) e uma mudança no que as pessoas querem (um movimento ao longo dela).</p>
      <p>A escolha de hoje move a curva de amanhã. Uma economia que produz mais <b>bens de capital</b> (máquinas, ferramentas, prédios) e menos <b>bens de consumo</b> agora abre mão de parte do consumo hoje, mas sua PPC se desloca mais para fora depois.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Para fora, giro, para dentro",
  },
  {
    kicker: '1.4', title: "Vantagem absoluta e comparativa", sub: "quem deve produzir o quê",
    body: `
      <p class="lede">Um produtor tem <b>vantagem absoluta</b> em um bem quando consegue produzir mais dele do que outro produtor com os mesmos recursos. Tem <b>vantagem comparativa</b> quando consegue produzir o bem a um custo de oportunidade menor.</p>
      <p>Dois países hipotéticos, cada um com a mesma quantidade de recursos, põem todos eles em um só bem (uma tabela de <b>produção</b>):</p>
      ${outTable}
      <p>Alta tem a vantagem absoluta nos dois: ${TR.Alta.corn} toneladas de milho contra ${TR.Bora.corn} de Bora, e ${TR.Alta.steel} de aço contra ${TR.Bora.steel}. Isso não decide quem deve produzir o quê. Os custos de oportunidade decidem. Alta sacrifica ${TR.Alta.steel} de aço por ${TR.Alta.corn} de milho, então 1 tonelada de milho lhe custa ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} tonelada de aço. Com números de produção, divida o <i>outro</i> bem pelo bem cujo preço você calcula.</p>
      ${ocTable}
      <p>O milho é mais barato em Alta (${g(M.OCC.Alta)} de aço contra ${g(M.OCC.Bora)}): Alta tem a vantagem comparativa no milho. O aço é mais barato em Bora (${g(M.OCS.Bora)} de milho contra ${g(M.OCS.Alta)}): Bora a tem no aço, embora Alta produza mais aço. Os dois custos de oportunidade de um país são inversos um do outro, então, a menos que seus custos sejam iguais, cada país tem a vantagem comparativa em um bem.</p>
      <p>Quando uma tabela dá <b>insumos</b> (horas ou trabalhadores para fazer uma unidade), menos horas é a vantagem absoluta, e o custo de oportunidade de um bem é suas próprias horas divididas pelas horas do outro bem.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Absoluta e comparativa",
  },
  {
    kicker: '1.4', title: "Ganhos do comércio", sub: "especializar-se, comerciar e consumir além da curva",
    body: `
      <p class="lede">Quando cada produtor se especializa no bem de sua vantagem comparativa e eles comerciam em termos entre seus custos de oportunidade, ambos podem consumir além de sua própria PPC.</p>
      <p>Sem comércio, cada país consome o que produz, um ponto sobre sua própria PPC: Alta (${TR.aut.Alta.join(', ')}) e Bora (${TR.aut.Bora.join(', ')}), milho primeiro. Juntos: ${TR.aut.Alta[0] + TR.aut.Bora[0]} toneladas de milho e ${TR.aut.Alta[1] + TR.aut.Bora[1]} de aço.</p>
      <p>Agora Alta produz só milho (${TR.Alta.corn}) e Bora só aço (${TR.Bora.steel}): mais dos dois no total. Alta envia ${TR.sent} toneladas de milho e recebe ${M.GOT} toneladas de aço, ${TR.terms} de aço por tonelada de milho.</p>
      ${gainTable}
      <p>Os dois terminam além de sua própria PPC. Com ${M.CONS.Alta[1]} toneladas de aço, Alta sozinha só poderia ter ${M.onPPC(TR.Alta, M.CONS.Alta[1])} toneladas de milho, não ${M.CONS.Alta[0]}. Com ${M.CONS.Bora[1]} de aço, Bora poderia ter ${M.onPPC(TR.Bora, M.CONS.Bora[1])} de milho, não ${M.CONS.Bora[0]}.</p>
      <p>Os <b>termos de troca</b> devem ficar entre os dois custos de oportunidade, aqui entre ${g(M.OCC.Alta)} e ${g(M.OCC.Bora)} tonelada de aço por tonelada de milho. A ${TR.terms}, Alta recebe mais aço por seu milho do que os ${g(M.OCC.Alta)} a que renunciaria para produzir esse aço, e Bora paga menos que os ${g(M.OCC.Bora)} a que renunciaria para cultivar o milho. Fora dessa faixa, um dos lados preferiria produzir o bem por conta própria, e não há negócio.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Ambos consomem além de suas curvas",
  },
  {
    kicker: '1.5', title: "Custos explícitos e implícitos", sub: "o custo de oportunidade completo de uma escolha",
    body: `
      <p class="lede">O custo econômico de uma escolha é todo o seu custo de oportunidade: os custos <b>explícitos</b> pagos em dinheiro, mais os custos <b>implícitos</b> do que se sacrifica, embora nenhum dinheiro mude de mãos.</p>
      <p>Sam, um estudante hipotético, está decidindo se vai a um show. O ingresso custa $${G.ticket} e o transporte de ida e volta $${G.travel}: $${M.EXPLICIT} de custos explícitos. Para ir, ele também teria de faltar a um turno de trabalho que paga $${G.shift}. Esse pagamento é um custo implícito: ele nunca o entrega, mas abre mão dele do mesmo jeito.</p>
      <p>O show vale $${G.worth} para ele: o máximo que pagaria para ir.</p>
      <ul>
        <li>Contando só o dinheiro: $${G.worth} de benefício contra $${M.EXPLICIT}, então vá.</li>
        <li>Contando todo o custo de oportunidade: $${G.worth} contra $${M.EXPLICIT} + $${G.shift} = $${M.ECON}, então fique e trabalhe. Essa é a escolha racional.</li>
      </ul>
      <p>Quem decide racionalmente conta os dois tipos de custo. Os custos implícitos de uma firma incluem o salário a que o dono renuncia para tocá-la e os juros que o dinheiro do próprio dono renderia em outro lugar.</p>
      <p>Do lado do benefício, o benefício total de um consumidor é medido como <b>utilidade</b>, a satisfação de consumir (1.6). O de uma firma é a sua <b>receita total</b>.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "O custo que ninguém paga em dinheiro",
  },
  {
    kicker: '1.5', title: "Benefício total e custo total", sub: "a escolha ótima maximiza o benefício líquido",
    body: `
      <p class="lede">A melhor escolha torna o <b>benefício líquido total</b>, o benefício total menos o custo total, o maior possível.</p>
      <p>As equipes de limpeza da cidade de novo, em milhares de dólares por mês:</p>
      ${crewTable}
      <p>O benefício líquido sobe até $${M.NB[M.QSTAR]} mil com ${M.QSTAR} equipes e depois cai: com ${M.QSTAR + 1} equipes o benefício é maior (${M.TB[M.QSTAR + 1]}), mas o custo cresceu mais. ${M.QSTAR} equipes é a escolha ótima. Não é a escolha com o maior benefício total (essa é a de ${M.NC} equipes), nem a de menor custo (nenhuma).</p>
      <p>Na figura, o azul é o benefício total, o vermelho o custo total; a haste preta é a diferença entre eles, e as barras à direita são essa diferença para cada número de equipes.</p>
      <p>A contratação pode ser feita uma equipe de cada vez, então a mesma resposta vem de comparar uma equipe por vez (1.6). Algumas decisões não podem ser divididas em incrementos: uma ponte é construída ou não. Então compare os totais. Uma ponte que vale $${M.BRIDGE.tb} mil para a cidade e custa $${M.BRIDGE.tc} mil deve ser construída: benefício líquido de $${M.BRIDGE.tb - M.BRIDGE.tc} mil.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "A maior diferença",
  },
  {
    kicker: '1.6', title: "Utilidade total e marginal", sub: "utilidade marginal decrescente",
    body: `
      <p class="lede"><b>Utilidade</b> é a satisfação que um consumidor obtém ao consumir. A <b>utilidade total</b> (TU) vem de todas as unidades; a <b>utilidade marginal</b> (MU) é o acréscimo de mais uma unidade: MU = ΔTU ÷ ΔQ.</p>
      <p>Jo, um consumidor hipotético, come tacos. A utilidade é contada em unidades inventadas, os utils:</p>
      ${tacoTable}
      <p>Cada taco acrescenta menos que o anterior: <b>utilidade marginal decrescente</b>. O primeiro, comido com fome, acrescenta ${M.MUX[0]} utils; o quarto, ${M.MUX[3]}. Isso vale para quase tudo que as pessoas consomem, e é uma das razões de a curva de demanda ter inclinação negativa: os compradores pagam menos por mais.</p>
      <p>A utilidade total continua subindo enquanto a MU for positiva, só que cada vez mais devagar, como mostram os degraus da figura. Ela chega ao topo, ${M.TUMAX}, com ${M.SATED} tacos; o ${M.SATED + 1}º acrescenta ${M.MUX[M.SATED]}, e o ${M.SATED + 2}º tira ${-M.MUX[M.SATED + 1]} (vermelho). A utilidade total é máxima onde a utilidade marginal cai a zero.</p>
      <p>Então, se os tacos fossem de graça, Jo pararia em ${M.SATED}. Eles não são de graça: cada um custa dinheiro que poderia comprar outra coisa. As próximas duas páginas põem preço neles.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "Cada taco acrescenta menos",
  },
  {
    kicker: '1.6', title: "Gastando um orçamento", sub: "utilidade marginal por dólar",
    body: `
      <p class="lede">Um consumidor com renda limitada obtém a maior utilidade gastando cada dólar onde ele mais acrescenta: no bem com a maior <b>utilidade marginal por dólar</b>, MU ÷ P.</p>
      <p>A teoria da escolha do consumidor supõe que os consumidores são racionais: querem tornar sua utilidade total a maior possível, dadas as restrições que não podem mudar, sua renda e os preços que enfrentam. E sua utilidade marginal é decrescente.</p>
      <p>Jo tem $${M.INCOME}. Os tacos custam $${M.PX}, as vitaminas $${M.PY}:</p>
      ${muTable}
      <p>Comparar só as utilidades marginais seria um erro: a primeira vitamina dá ${M.MUY[0]} utils, mas custa o dobro de um taco. Por dólar, ela dá ${M.MUPY[0]}.</p>
      <p>Então Jo gasta unidade por unidade, sempre no que tem maior MU por dólar: ${buyList}. Cada passo é desenhado na figura; a barra vermelha é o orçamento gasto. Depois da ${M.BUYS.length}ª compra os $${M.INCOME} acabam, com ${B.x} tacos e ${B.y} vitaminas.</p>
      <p>O primeiro taco vem em segundo, embora seus ${M.MUX[0]} utils sejam menos que os ${M.MUY[1]} da segunda vitamina: por dólar, ${M.MUPX[0]} supera ${M.MUPY[1]}.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "Cada dólar onde mais acrescenta",
  },
  {
    kicker: '1.6', title: "A regra de maximização da utilidade", sub: "MU por dólar igual entre os bens",
    body: `
      <p class="lede">A utilidade total é máxima quando toda a renda é gasta e a utilidade marginal por dólar da última unidade é a mesma para todos os bens:</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, com P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = renda.</p>
      <p>Jo termina com ${B.x} tacos e ${B.y} vitaminas. O último taco: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. A última vitamina: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. Iguais (a linha preta na figura). Gasto: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}, tudo. Utilidade total: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
      <p>Qualquer outra forma de gastar exatamente $${M.INCOME} dá menos. ${M.ALT[0][0]} tacos e ${M.ALT[0][1]} vitaminas dão ${M.TU(...M.ALT[0])}; ${M.ALT[1][0]} tacos e ${M.ALT[1][1]} vitaminas dão ${M.TU(...M.ALT[1])}.</p>
      <p>Quando as razões não são iguais, mova o gasto para o bem com maior MU por dólar. Com ${M.ALT[1][0]} tacos e ${M.ALT[1][1]} vitaminas, o último taco dá ${M.MUPX[M.ALT[1][0] - 1]} por dólar e a última vitamina ${M.MUPY[M.ALT[1][1] - 1]}. Abrir mão dessa vitamina perde ${M.MUY[M.ALT[1][1] - 1]} utils e libera $${M.PY}, o bastante para mais dois tacos que valem ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}. Comprar mais tacos reduz a MU deles; comprar menos vitaminas aumenta a delas, até as duas ficarem iguais.</p>
      <p>Se MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>: compre mais x e menos y. A regra também dá a lei da demanda: um preço menor dos tacos aumenta a MU por dólar deles, então Jo compra mais.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "Os últimos dólares, iguais",
  },
  {
    kicker: '1.6', title: "Análise marginal", sub: "benefício marginal e custo marginal",
    body: `
      <p class="lede">A <b>análise marginal</b> compara o benefício extra de fazer um pouco mais de algo com o custo extra. Faça mais enquanto o <b>benefício marginal</b> (MB) for maior que o <b>custo marginal</b> (MC); faça menos se MB for menor que MC; pare onde forem iguais.</p>
      ${margTable}
      <p>A equipe 1 acrescenta $${M.MB[0]} mil de benefício por $${M.MC[0]} mil de custo: contrate. As equipes 2 e 3 também cobrem seu custo. A equipe ${M.QSTAR + 1} acrescentaria $${M.MB[M.QSTAR]} mil por $${M.MC[M.QSTAR]} mil: reduz o benefício líquido em $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} mil. Então pare em ${M.QSTAR}, a mesma resposta que os totais deram (1.5), onde o benefício líquido era máximo.</p>
      <p>Com curvas contínuas, o ótimo é exatamente onde MB = MC. Em uma tabela, tome toda unidade cujo MB seja pelo menos igual ao seu MC e pare antes da primeira que falhar.</p>
      <p>O MB de cada passo é a variação do benefício total, e cada MC a variação do custo total: ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. Quando algo não custa nada na margem, MC = 0, então a regra diz para continuar até MB = 0, onde o benefício total é máximo, como nos tacos grátis de Jo.</p>
      <p>É assim que uma pessoa, firma ou governo racional decide se aumenta, diminui ou mantém uma atividade onde está.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "Contrate enquanto o MB cobrir o MC",
  },
  {
    kicker: '1.6', title: "Custos irrecuperáveis", sub: "o que já foi gasto não muda a margem",
    body: `
      <p class="lede">A quantidade ótima não depende dos <b>custos irrecuperáveis</b>, custos fixos já pagos que nenhuma escolha agora pode mudar, nem de benefícios fixos já decididos por escolhas passadas.</p>
      <p>Suponha que a cidade já tenha comprado um caminhão para as equipes, $${M.FIXED} mil, e não possa reaver o dinheiro. Todo custo total da tabela sobe $${M.FIXED} mil, e todo benefício líquido cai na mesma quantia:</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["benefício líquido antes", ...M.NB.map(sg)], ["depois do caminhão", ...NBF.map(sg)]])}
      <p>O melhor número de equipes continua sendo ${M.QSTAR}. O caminhão não acrescenta nada ao custo de mais uma equipe, então nenhum custo marginal muda, nem nenhum benefício marginal. Na figura, a linha de custo total sobe $${M.FIXED} mil, paralela a si mesma; as barras afundam todas, e a mais alta continua em ${M.QSTAR}.</p>
      <p>A <b>falácia do custo irrecuperável</b> é deixar o dinheiro já gasto conduzir uma decisão: ficar até o fim de um filme ruim porque o ingresso foi pago, ou uma firma despejar mais dinheiro num projeto fracassado porque já investiu muito nele. O ingresso se foi de qualquer forma; só o que vem a seguir pode mudar.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "A linha de custo inteira sobe",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "Custo de oportunidade constante: cada cem bicicletas custa o mesmo pão. Uma reta.", increasing: "Custo de oportunidade crescente: cada cem bicicletas custa mais pão que as anteriores. Arqueada para fora (côncava em relação à origem).", decreasing: "Custo de oportunidade decrescente: cada cem bicicletas custa menos pão que as anteriores. Arqueada para dentro (convexa em relação à origem)." }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} mil pães`]) }]);
export const PLATES = {
  mb: { text: "O benefício marginal de cada equipe: o que ela acrescenta ao benefício total da cidade. Cada uma acrescenta menos que a anterior, pois as ruas mais sujas são limpas primeiro.", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} mil`]) },
  mc: { text: "O custo marginal de cada equipe: o que ela acrescenta ao custo total. Cada uma custa mais que a anterior. As barras esmaecidas são equipes que não valem a contratação.", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} mil`]) },
  stop: { text: "O número ótimo de equipes: contrate toda equipe cujo benefício marginal cubra o custo marginal e pare antes da primeira que não cobrir.", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ["benefício líquido no ótimo", `$${M.NB[M.QSTAR]} mil`]]; } },
  shops: { text: "Os dois usos dos recursos da cidade. Cada unidade trabalha em um ou outro: para fazer mais bicicletas, tire recursos da padaria.", facts: s => [["na fábrica de bicicletas", `${Math.floor(rn(s))} of ${M.RES.n}`], ["na padaria", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "Os fatores de produção: terra (ladrilhos), trabalho (cilindros), capital (cubos) e empreendedorismo (cones). O que se move está em vermelho.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "Conhecimento estabelecido, como uma receita ou um método. Usá-lo em um lugar não o esgota em outro: é não rival, então não precisa ser escasso.", facts: () => [["usado por", "as duas lojas ao mesmo tempo"], ["esgotado", 'never']] },
  outputs: { text: "O que os recursos produzem: pão com os da padaria, bicicletas com os da fábrica de bicicletas. Mais de um significa menos do outro.", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} mil pães`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "O que os moradores querem. Nenhuma divisão dos recursos chega lá: os desejos superam os recursos. Isso é escassez.", facts: () => [["pão desejado", `${M.WANT.bread} (máximo possível ${M.MAXY})`], ["bicicletas desejadas", `${M.WANT.bikes} (máximo possível ${M.MAXX})`]] },
  plan: { text: "Cinza: a parcela de cada pergunta respondida por um plano do governo.", facts: () => [["coordenado por", "um plano central"], ["recursos pertencentes a", "principalmente o governo"]] },
  prices: { text: "Azul: a parcela de cada pergunta respondida pelos mercados, por meio dos preços.", facts: () => [["coordenado por", 'prices'], ["baseia-se em", "propriedade privada, troca voluntária"]] },
  spectrum: { text: "Sistemas econômicos, do planificado (tudo planejado) ao de mercado (tudo deixado aos preços). As economias reais são todas mistas.", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "A economia mostrada: planificada, mista ou de mercado. Na economia mista, cada pergunta é respondida em parte por plano e em parte por preços.", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "A fronteira de possibilidades de produção: o máximo de pão que a cidade pode assar para cada número de bicicletas, com todos os recursos em uso e a tecnologia fixa.", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} centenas de bicicletas, ${p.bread} mil pães`]) },
  steps: { text: "Entre cada par de pontos: cem bicicletas a mais (azul) e o pão sacrificado por elas (vermelho), o custo de oportunidade.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} mil pães`]) },
  walker: { text: "A combinação que a cidade escolhe, movendo-se ao longo da curva. Todo ponto sobre ela é eficiente na produção.", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} mil pães`]] },
  effcurve: { text: "A PPC e as combinações atingíveis sobre ela ou dentro dela (sombreadas). Fora é inatingível com os recursos e a tecnologia de hoje.", facts: () => [["só pão", `${M.MAXY} mil pães`], ["só bicicletas", `${M.MAXX} hundred`]] },
  mover: { text: "Um ponto de produção. Dentro: recursos ociosos ou mal usados. Sobre: eficiente na produção. Fora: inatingível por ora.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "A partir de um ponto dentro da curva, o pão que os recursos ociosos poderiam acrescentar sem abrir mão de nenhuma bicicleta.", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["poderia acrescentar", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} mil pães`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "A FPP com os recursos e a tecnologia de hoje.", facts: () => [["só pão", `${M.MAXY}`], ["só bicicletas", `${M.MAXX}`]] },
  ppc1: { text: "A PPC depois de uma mudança nos recursos ou na tecnologia. Para fora: crescimento. Uma rotação: mudança para um só bem. Para dentro: contração.", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["só bicicletas", (M.MAXX * c.kx).toFixed(1)], ["só pão", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `PPC reta de Alta: ${TR.Alta.corn} toneladas de milho ou ${TR.Alta.steel} de aço. Tem a vantagem absoluta nos dois bens e a vantagem comparativa no milho.`, facts: () => [["1 milho custa", `${g(M.OCC.Alta)} steel`], ["1 aço custa", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `PPC reta de Bora: ${TR.Bora.corn} toneladas de milho ou ${TR.Bora.steel} de aço. Sua vantagem comparativa é o aço.`, facts: () => [["1 milho custa", `${g(M.OCC.Bora)} steel`], ["1 aço custa", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "O que cada país consome. Cinza: sem comércio, sobre a própria PPC. Preto: depois de se especializar e comerciar, além dela.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} milho, ${t.Alta[1].toFixed(0)} aço`], ["Bora", `${t.Bora[0].toFixed(0)} milho, ${t.Bora[1].toFixed(0)} aço`]]; } },
  crates: { text: `A troca: Alta envia ${TR.sent} toneladas de milho; Bora devolve ${M.GOT} toneladas de aço.`, facts: () => [['terms', `${TR.terms} de aço por milho`], ["Alta envia", `${TR.sent} corn`], ["Bora envia", `${M.GOT} steel`]] },
  terms: { text: "Termos de troca que os dois países aceitam: entre seus custos de oportunidade do milho. O ponto é o preço que combinam.", facts: () => [["Custo do milho em Alta", `${g(M.OCC.Alta)} steel`], ["Custo do milho em Bora", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "Custos explícitos: o dinheiro que Sam de fato paga para ir.", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["total explícito", `$${M.EXPLICIT}`]] },
  implicit: { text: "O custo implícito: o pagamento do turno a que Sam renuncia. Nenhum dinheiro muda de mãos, mas ele faz parte do custo de oportunidade.", facts: () => [["turno a que renuncia", `$${G.shift}`], ["custo econômico", `$${M.ECON}`]] },
  benefit: { text: "Quanto o show vale para Sam: o máximo que ele pagaria para ir.", facts: () => [['benefit', `$${G.worth}`], ["contra o custo explícito", `+$${G.worth - M.EXPLICIT}`], ["contra o custo econômico", `−$${M.ECON - G.worth}`]] },
  tb: { text: "Benefício total das equipes para a cidade: sobe, cada vez mais devagar.", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} mil`]) },
  tc: { text: "Custo total das equipes: sobe cada vez mais rápido. Um custo irrecuperável eleva a linha inteira na mesma quantia.", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} mil`]) },
  tc0: { text: "Custo total antes do caminhão irrecuperável. Cada ponto fica mais baixo na mesma quantia, então cada passo, cada custo marginal, é o mesmo.", facts: () => [["custo irrecuperável", `$${M.FIXED} mil`]] },
  nb: { text: "Benefício líquido, benefício total menos custo total, para cada número de equipes. A barra mais alta é a escolha ótima.", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} mil`]) },
  cursor: { text: "Um número de equipes e a diferença entre o benefício total e o custo total nele.", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["benefício total", lin(M.TB, q).toFixed(0)], ["custo total", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Utilidade total de Jo, taco por taco: cada novo bloco é a utilidade marginal daquele taco, empilhada sobre todos os anteriores.", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["utilidade total", `${M.TUX[k]}`]]; } },
  mu: { text: "Utilidade marginal de cada taco: em queda, utilidade marginal decrescente. Abaixo de zero, mais um taco deixa Jo pior.", facts: s => { const k = eat(s); return [['taco', `${k}`], ["utilidade marginal", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `Tacos a $${M.PX}: utilidade marginal por dólar de cada um. Azul depois de comprado.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `Vitaminas a $${M.PY}: utilidade marginal por dólar de cada uma. Azul depois de comprada.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `Os $${M.INCOME} de Jo, ficando vermelhos à medida que são gastos.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} tacos, ${b.y} vitaminas` : "ainda nada"]]; } },
  level: { text: "A utilidade marginal por dólar da compra mais recente, traçada nos dois bens. No fim, ela encontra o último taco e a última vitamina na mesma altura.", facts: () => [["último taco", `${M.MUPX[B.x - 1]} por $`], ["última vitamina", `${M.MUPY[B.y - 1]} por $`], ["utilidade total", `${M.TU(B.x, B.y)}`]] },
};

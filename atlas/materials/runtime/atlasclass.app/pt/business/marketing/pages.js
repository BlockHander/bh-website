// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "novos clientes", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "taxa de pedidos"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["amostra do café", ...M.SKEWED.map(String)], ["amostra justa", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "lucro por unidade"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "unidades vendidas", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["depois, clientes sensíveis", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["depois, clientes menos sensíveis", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "o fabricante recebe por unidade", 'units', "lucro do fabricante"], [["direto (site próprio)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["indireto (atacadista, varejistas)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Marketing", sub: "clientes, pesquisa e os quatro Ps",
    body: `
      <p class="lede">Todo ano as empresas lançam milhares de novos produtos no mercado. Alguns dominam seus mercados; outros desaparecem em silêncio. Grande parte da diferença é o marketing.</p>
      <p><b>Marketing</b> é tudo o que uma empresa faz para descobrir os problemas, as necessidades e os desejos dos clientes, e para promover, vender e entregar produtos a eles. Começa pelo cliente, não pelo produto: quem vai comprar, por quê e quanto pagaria.</p>
      <p>A figura põe um <b>cliente-alvo</b> no centro e as quatro decisões que os profissionais de marketing tomam em torno dele, muitas vezes chamadas de os quatro Ps: o <b>produto</b>, seu <b>preço</b>, a <b>praça</b> em que os clientes o obtêm e a <b>promoção</b> que fala dele. Cada uma é definida pensando nesse cliente.</p>
      <p>Este capítulo segue a ordem do curso: quem são os clientes e que dados os descrevem (2.1), como decidem o que comprar (2.2), como as empresas pesquisam um mercado e testam seus palpites (2.3) e, depois, os quatro Ps um a um (2.4–2.7).</p>
      <p>Esta é a Unidade 2 de AP Business with Personal Finance, 20–30% da seção de múltipla escolha do exame. As questões vêm com dados para ler: resultados de pesquisas, tabelas de vendas, gráficos e anúncios.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "O composto de marketing",
  },
  {
    kicker: '2.1', title: "Clientes e seus dados", sub: "quem atender, e o risco de conhecê-los",
    body: `
      <p class="lede">Os dados dos clientes ajudam os profissionais de marketing a decidir quais clientes atender, quais produtos fazer e como divulgá-los de forma eficaz e lucrativa.</p>
      <p>Os profissionais de marketing coletam dois tipos de características:</p>
      <ul>
        <li><b>Demográficas</b>: qualidades mensuráveis que descrevem uma população, como ${list(M.DEMO)}.</li>
        <li><b>Psicográficas</b>: fatores cognitivos e comportamentais, como ${list(M.PSYCHO)} das pessoas.</li>
      </ul>
      <p>Os dados vêm de ferramentas digitais (${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), de pesquisas tradicionais (${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}) e de outras empresas, que os vendem.</p>
      <p>Na figura, os registros fluem dos clientes por cada fonte até um repositório: etiquetas azuis indicam dados demográficos, vermelhas, psicográficos.</p>
      <p><b>O risco.</b> Coletar, compilar e armazenar ${list(M.SENSITIVE)} pode violar a privacidade dos clientes, sobretudo quando eles não sabem que seus dados são coletados nem como serão usados. Dados que não estão bem protegidos podem vazar numa <b>violação de dados</b> (os registros vermelhos saindo do repositório na figura), expondo os clientes a <b>fraudes</b> e ao <b>roubo de identidade</b>.</p>
      <p>Assim, uma empresa pesa os benefícios de usar os dados contra seus próprios riscos: perda de clientes, violação de seus valores centrais e dano à sua reputação.</p>
      <p><b>Para o seu próprio dinheiro:</b> compartilhe apenas os dados que uma compra exige, use uma senha forte e diferente para cada conta e confira os extratos do banco e do cartão em busca de cobranças que você não fez.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "Registros entrando, registros saindo",
  },
  {
    kicker: '2.1', title: "Segmentos e clientes-alvo", sub: "segmentação de mercado e o perfil do cliente",
    body: `
      <p class="lede">A <b>segmentação de mercado</b> agrupa clientes em potencial em <b>segmentos de mercado</b> por características demográficas e psicográficas em comum, para que uma empresa veja o que cada grupo precisa e deseja e como seu produto pode atendê-los.</p>
      <p>Uma loja de bicicletas hipotética pesquisou ${M.SEG_N} clientes e os separou por idade (demográfico) e pelo motivo de pedalar (psicográfico):</p>
      ${segTable}
      <p>A loja escolhe seus <b>clientes-alvo</b>: os compradores com maior probabilidade de comprar um produto específico por causa de seus desejos, necessidades e preferências. Para um cadeado resistente para o trajeto diário e pneus à prova de furos, são os jovens que pedalam para trabalhar, ${M.SEGS[M.TARGET].n} de ${M.SEG_N}.</p>
      <p>Um <b>perfil de cliente</b> personifica o alvo: uma descrição fictícia de um cliente de amostra, com dados demográficos e psicográficos e seus desejos, necessidades e preferências. O da loja é ${M.PROFILE.name}, ${M.PROFILE.age}: ${list(M.PROFILE.lines)}.</p>
      <p>Projetar o produto, a marca, o preço e os anúncios para ${M.PROFILE.name} costuma ser mais eficaz e menos custoso do que tentar agradar a todos ao mesmo tempo.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "Separados em segmentos",
  },
  {
    kicker: '2.1', title: "Relacionamento com os clientes", sub: "custo de aquisição e valor do tempo de vida do cliente",
    body: `
      <p class="lede">As empresas constroem relacionamentos com os clientes por meio de atendimento personalizado, <b>programas de recompensas</b> para compradores frequentes e oportunidades de dar <b>feedback</b>, como pesquisas de satisfação. As redes sociais e a internet facilitam as três coisas.</p>
      <p>Relacionamentos fortes aumentam o lucro de duas formas.</p>
      <p>O <b>custo de aquisição de clientes (CAC)</b> cai, porque clientes satisfeitos indicam novos. O CAC é o total dos custos de marketing, publicidade e vendas para conquistar clientes dividido pelo número de clientes conquistados. O ano de uma torrefadora de café hipotética:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)} por cliente. Se as indicações trouxerem mais ${M.ACQ.referred} sem custo extra, o CAC cai para ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}.</p>
      <p>O <b>valor do tempo de vida do cliente</b> sobe: o valor estimado que um cliente gastará nos produtos da empresa ao longo do tempo. Clientes satisfeitos têm mais <b>fidelidade à marca</b> e compram de novo. Um cliente que compra um pacote de ${usd(M.LTV.bag)} por mês gasta ${usd(M.YEAR_SPEND)} por ano. Se ficar ${M.LTV.loyal} anos, seu valor do tempo de vida é ${usd(M.LTV_LOYAL)}; se sair depois de ${M.LTV.once}, é ${usd(M.LTV_ONCE)}.</p>
      <p>A figura desenha os dois: a barra de custo dividida entre os novos clientes e os gastos de cada cliente subindo ano a ano, em vermelho o cliente fiel, em azul o de uma única compra.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "Custo para conquistar, valor para manter",
  },
  {
    kicker: '2.2', title: "Como os consumidores decidem", sub: "compra racional e habitual, e o que a molda",
    body: `
      <p class="lede">Os consumidores compram bens e serviços para atender a necessidades e desejos básicos. Quando produtos concorrentes atendem à mesma necessidade, a escolha depende de ${list(M.RIVAL_BY)}.</p>
      <p>Algumas decisões, sobretudo as importantes, como comprar uma casa, seguem um <b>processo racional</b>: ${list(M.RATIONAL)}, de forma sistemática. Ele encontra o produto que melhor atende às necessidades e desejos do comprador, mas tem custos, sobretudo o tempo gasto reunindo informações. Muitas decisões menores, como um café a caminho do trabalho, são <b>habituais</b> ou de rotina. Na figura, o comprador toma o caminho longo para a casa e o curto para o café.</p>
      <p>Quatro tipos de fatores moldam toda compra, as setas que chegam ao comprador:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b> (${f.eg}) moldam ${f.how}.</li>`).join('')}</ul>
      <p>Um comprador com orçamento apertado (pessoal) que confia no conselho de um amigo (social) ainda pode comprar a marca com que cresceu (aprendizado, um fator psicológico) porque é a única na prateleira naquele dia (situacional).</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "Caminho longo, caminho curto",
  },
  {
    kicker: '2.2', title: "Padrões de compra", sub: "como leis e tecnologia os mudam",
    body: `
      <p class="lede">Um <b>padrão de compra</b> é a rotina típica de compra de um consumidor: o <b>momento</b>, a <b>frequência</b> e a <b>quantidade</b> das compras.</p>
      <p>Os padrões dependem de onde a pessoa mora e trabalha, de sua renda e dos padrões de sua família e amigos. A figura acompanha uma família hipotética por ${M.WEEKS} semanas: cada ponto é uma compra, e seu tamanho, o número de pacotes.</p>
      <p>A <b>tecnologia</b> e a inovação tornam acessíveis novos produtos e novas formas de comprar. Quando ${M.EVENTS[0][1]}, a família passa de um pacote por semana numa loja para dois pacotes a cada duas semanas on-line: novo momento, nova frequência e nova quantidade. Em escala maior, a internet nos anos 1990 e os smartphones nos anos 2010 mudaram como as pessoas compram, buscam informação e se divertem.</p>
      <p>As <b>leis</b> regulam o que os consumidores podem comprar, e quando e onde. As <b>leis de proteção ao consumidor</b> ajudam as pessoas a evitar produtos fraudulentos ou inseguros. Quando ${M.EVENTS[1][1]}, a família recorre a um <b>substituto</b>: limites legais costumam dar origem a produtos substitutos, já que os consumidores encontram novas formas de atender às mesmas necessidades e desejos.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "Doze semanas de compras",
  },
  {
    kicker: '2.2', title: "Os princípios de influência", sub: "os sete de Cialdini e as táticas construídas sobre eles",
    body: `
      <p class="lede">O psicólogo Robert Cialdini descreveu <b>princípios de influência</b>: fatores psicológicos que levam as pessoas a atender a um pedido. Os profissionais de marketing constroem táticas de venda sobre eles.</p>
      ${tbl(['principle', "as pessoas tendem a…", "a tática de um profissional de marketing"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>No exame, nomeie o princípio a partir da tática. Um banner de “última chance” é escassez, não consenso; um dentista que recomenda uma pasta de dente é autoridade, não simpatia. A figura acende um princípio de cada vez.</p>
      <p><b>Como comprador</b>, a mesma lista é uma defesa: urgência, brindes e uma multidão de avaliações de cinco estrelas são feitos para acelerar uma decisão. Desacelerar para comparar o preço e as características dos produtos concorrentes é o processo racional da seção 2.2.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "Sete alavancas",
  },
  {
    kicker: '2.3', title: "Por que as empresas fazem pesquisa de mercado", sub: "desejável, viável e rentável",
    body: `
      <p class="lede">A <b>pesquisa de mercado</b> é a coleta de informações detalhadas sobre mercados, produtos e comportamento do cliente para orientar as decisões de marketing.</p>
      <p>Os pesquisadores coletam dois tipos de dados:</p>
      <ul>
        <li><b>Quantitativos</b>: números que podem ser medidos e analisados. Respondem quantos, quanto, com que frequência: na pesquisa de uma fabricante de garrafas hipotética, ${pct(M.QUANT.share, 0)} dos compradores pagariam mais por uma garrafa mais leve.</li>
        <li><b>Qualitativos</b>: descrições em palavras e imagens. Respondem por quê e como: uma das mesmas compradoras escreveu: “${M.QUANT.quote}”</li>
      </ul>
      <p>Antes de comprometer recursos significativos com um <b>novo produto</b>, uma empresa usa a pesquisa para testar três coisas, os três círculos da figura:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>Um produto que vale lançar fica onde os três se sobrepõem. Um aparelho que os clientes adoram, mas que custa mais para fazer do que eles pagariam, é desejável e viável, mas não rentável.</p>
      <p>Empresas com <b>produtos existentes</b> também pesquisam: para acompanhar as necessidades e desejos mutáveis dos clientes, identificar chances de inovar e planejar como manter ou ampliar a <b>participação de mercado</b>.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "Onde os três se sobrepõem",
  },
  {
    kicker: '2.3', title: "Testando uma hipótese", sub: "pesquisa secundária e primária",
    body: `
      <p class="lede">As empresas aprendem sobre clientes, concorrentes e o cenário de mercado, incluindo seus fatores <b>PESTEL</b>, por dois tipos de pesquisa.</p>
      <p>A <b>pesquisa de fontes secundárias</b> reúne informações que outros já publicaram: publicações e bases de dados governamentais, comerciais e acadêmicas. Cobre o tamanho do mercado (em dólares e clientes), tendências, segmentos e o que move as decisões dos clientes, incluindo detalhes sobre empresas concorrentes. Por ser mais barata do que uma extensa pesquisa primária, as empresas costumam começar por aqui para avaliar a viabilidade potencial de um produto.</p>
      <p>A <b>pesquisa de fontes primárias</b> coleta dados novos para testar uma <b>hipótese de negócio</b>: uma suposição sobre um cliente, produto ou mercado, testada antes de a empresa se comprometer com um curso de ação. O método segue os dados necessários:</p>
      <ul>
        <li><b>Pesquisas de opinião</b> (surveys): muitos dados quantitativos que refletem as opiniões de uma população.</li>
        <li><b>Grupos focais</b> e <b>entrevistas</b> individuais: dados qualitativos aprofundados de poucos clientes engajados, com perguntas de acompanhamento.</li>
        <li><b>Experimentos</b> e <b>observações</b>: o que os clientes fazem, não o que dizem, em um ambiente controlado ou natural.</li>
        <li>O <b>teste A/B</b>, um tipo de experimento: as respostas de clientes reais a duas alternativas viáveis.</li>
      </ul>
      <p>Uma loja on-line hipotética supôs que o frete grátis vende mais do que um desconto e mostrou a metade de seus visitantes cada versão da página de pagamento:</p>
      ${abTable}
      <p>A versão B converteu ${pct(M.AB_RATE.B)} dos visitantes contra ${pct(M.AB_RATE.A)}: a evidência apoia a hipótese.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "Seis formas de perguntar",
  },
  {
    kicker: '2.3', title: "Dados enviesados", sub: "amostras, perguntas neutras e os limites da pesquisa",
    body: `
      <p class="lede">A pesquisa só ajuda se os dados refletirem as pessoas que interessam à empresa. Duas coisas a enviesam.</p>
      <p><b>A amostra.</b> Ela precisa ser grande o bastante e composta como a população estudada. A cidade de uma barra de sucos hipotética tem ${M.POP_N} clientes regulares. Pesquisar ${M.SAMPLE} pessoas num café do campus, a primeira amostra da figura, encontra quase só estudantes; uma amostra justa de ${M.SAMPLE} sorteia cada grupo em proporção:</p>
      ${sampTable}
      <p><b>A pergunta.</b> Uma formulação neutra evita empurrar os respondentes para uma resposta. “${M.LEADING.bad}” convida a um sim; “${M.LEADING.good}” não.</p>
      <p><b>Até uma boa pesquisa pode errar.</b> Em ${M.NEWCOKE.year}, a Coca-Cola trocou sua fórmula por uma mais doce que havia vencido grandes testes cegos de sabor. Muitos clientes ficaram furiosos: os testes mediram um gole, não o apego à marca que conheciam. Em julho de ${M.NEWCOKE.year}, menos de três meses depois da mudança, a original voltou como Coca-Cola Classic.</p>
      <p>As empresas nem sempre conseguem prever como os clientes e os mercados vão reagir. Muitas vezes precisam inovar e agir com dados limitados, pouco claros ou contraditórios, e continuar testando.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "Uma amostra como a sua cidade",
  },
  {
    kicker: '2.3', title: "Visualizações de dados", sub: "o gráfico certo para o argumento",
    body: `
      <p class="lede">Os gráficos ajudam as partes interessadas a ver padrões, tendências e percepções nos dados de pesquisa e a tomar decisões baseadas em evidências. Uma empresa escolhe o gráfico que melhor mostra seu argumento.</p>
      <p>A figura mostra um mercado de sucos hipotético de quatro maneiras:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. Aqui, ${v.what}.</li>`).join('')}</ul>
      <p>Leia cada um pelo que pode mostrar. O gráfico de barras diz que a Citrus Co. teve a maior receita no ano passado, ${usd(M.RIVALS[0][1] * 1000)}. As barras empilhadas dizem que nossas vendas totais subiram de ${usd(M.LINE_TOT[0] * 1000)} para ${usd(M.LINE_TOT.at(-1) * 1000)} e que os smoothies cresceram mais rápido, de ${usd(M.LINES[1][1][0] * 1000)} para ${usd(M.LINES[1][1].at(-1) * 1000)}. O gráfico de linhas mostra os clientes subindo a cada ano, de ${M.CUSTOMERS[0].toLocaleString('en-US')} para ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}. A pizza mostra nossa participação de mercado: ${usd(M.RIVALS[1][1] * 1000)} de ${usd(M.RIVAL_TOT * 1000)}, ${pct(M.SHARE[1][1])}.</p>
      <p>Uma pizza não consegue mostrar mudança ao longo do tempo, e um gráfico de linhas é uma forma ruim de comparar quatro empresas em um único ano.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "Um mercado, quatro gráficos",
  },
  {
    kicker: '2.4', title: "Desenvolvimento de produto", sub: "seis etapas, da ideia ao lançamento",
    body: `
      <p class="lede">O <b>desenvolvimento de produto</b> cria ou melhora um produto por meio de pesquisa e iteração, em geral em seis etapas, os pedestais da figura.</p>
      <ol>
        <li><b>Ideação</b>: gerar ideias para produtos novos ou melhorados por meio de pesquisa de mercado, pesquisa e desenvolvimento (P&D, ou R&D) técnicos e brainstorming.</li>
        <li><b>Validação</b>: testar a ideia com clientes em potencial, muitas vezes com um <b>produto mínimo viável (MVP)</b>, uma versão básica feita para saber se o produto consegue atingir o <b>ajuste produto-mercado</b> (product-market fit): uma demanda de clientes grande o bastante para dar lucro.</li>
        <li><b>Design</b>: obter materiais, construir <b>protótipos</b>, estimar os custos de produção e entrega e definir as características principais: funcionalidade (como funciona), a experiência do usuário e tamanho, cor e qualidade. O feedback sobre os protótipos mostra quem tende a comprar e como reage às características.</li>
        <li><b>Mensagem</b>: a estratégia geral de marketing. Uma <b>proposta de valor</b> diz a quem o produto serve, que problema ou necessidade atende e como supera as alternativas, com base em pesquisa. O <b>posicionamento do produto</b> molda como os clientes o veem em relação aos concorrentes.</li>
        <li><b>Produção</b>: construí-lo, usando o feedback do design; definir o processo de produção e a cadeia de suprimentos; ajustar a produção à demanda.</li>
        <li><b>Lançamento</b>: receber pedidos, distribuir o produto final e divulgá-lo ao segmento-alvo.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "Seis etapas",
  },
  {
    kicker: '2.4', title: "Marcas e o ciclo de vida do produto", sub: "identidade, genéricos e marketing em cada etapa",
    body: `
      <p class="lede">O <b>branding</b> desenvolve uma identidade, uma <b>marca</b>, para uma empresa ou produto: distingue-o dos concorrentes, aumenta o reconhecimento e cria fidelidade.</p>
      <p>A identidade de uma marca decorre da visão da empresa ou da proposta de valor do produto: um serviço de entregas que promete rapidez pode escolher um nome e um logotipo que sugiram movimento. Ela é transmitida por um nome, ideia, termo, símbolo ou design, muitas vezes protegido como <b>marca registrada</b>. Alguns clientes se importam mais com economizar do que com marcas, então as empresas também vendem produtos <b>genéricos</b>: na prateleira da figura, ${usd(M.BRAND.generic)} contra os ${usd(M.BRAND.brand)} da marca.</p>
      <p>O <b>ciclo de vida do produto</b> acompanha um produto da introdução, o fim do desenvolvimento, ao declínio, conforme a demanda dos clientes muda. Em cada etapa, o marketing se adapta para enfrentar os concorrentes e manter ou ampliar a participação de mercado:</p>
      ${tbl(['stage', 'sales', "foco do marketing"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>No crescimento, as vendas sobem a uma taxa crescente, a produção aumenta e entram concorrentes. Na maturidade, o mercado está saturado, e a empresa defende sua participação. No declínio, os clientes se voltam para produtos concorrentes ou novos substitutos.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "Subida, platô, declínio",
  },
  {
    kicker: '2.5', title: "Estratégias de precificação", sub: "custo, valor, concorrentes e penetração",
    body: `
      <p class="lede">Uma <b>estratégia de precificação</b> decide quanto cobrar. O preço certo é decisivo para a viabilidade de uma empresa: atrai e mantém clientes e gera receita e lucro.</p>
      <p>Toda estratégia parte do <b>custo unitário</b> de produzir e distribuir o produto. Um preço baixo pode conquistar participação de mercado, mas um produto não é lucrativo se o preço for igual ou menor que o custo unitário. Uma garrafa de água hipotética custa ${usd(M.UNIT)} por unidade:</p>
      ${stratTable}
      <ul>
        <li>A <b>precificação baseada em custo</b> define o preço para obter um lucro por unidade escolhido (preço menos custo unitário), sem considerar o valor percebido pelos clientes nem os preços dos concorrentes. Serve para empresas com custos unitários claros que conseguem explicar, como empreiteiras de construção.</li>
        <li>A <b>precificação competitiva</b> define o preço pelos preços dos concorrentes (igualar preços). Uma empresa que acha seu produto bem diferenciado pode cobrar um preço premium; uma cujo produto não é pode cobrar igual ou abaixo dos concorrentes para ganhar participação à custa do lucro por unidade.</li>
        <li>A <b>precificação baseada em valor</b> define o preço pelo que os clientes acham que o produto vale. Produtos muito diferenciados ou de valor único a usam mais.</li>
        <li>A <b>precificação de penetração</b> define um preço baixo, possivelmente abaixo do custo unitário, planejando aumentá-lo depois (aqui para ${usd(M.PEN.later)}), para atrair clientes sensíveis ao preço dos concorrentes e ampliar rápido a participação de mercado.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "Quatro preços, um custo",
  },
  {
    kicker: '2.5', title: "Poder de precificação e a lei", sub: "clientes sensíveis e o que é ilegal",
    body: `
      <p class="lede">O <b>poder de precificação</b> é a capacidade de aumentar os preços sem arriscar a participação de mercado.</p>
      <p>Empresas em mercados muito competitivos e com pouca diferenciação têm pouco dele e podem ter de manter os preços o mais baixo possível. As de mercados menos competitivos, ou com produtos muito diferenciados, têm mais e podem precificar de forma mais lucrativa.</p>
      <p>O poder de precificação também depende de quão fortemente os clientes reagem ao preço, medido pela <b>elasticidade-preço da demanda</b>. Com demanda elástica (sensível), um aumento de preço pode reduzir a receita porque os clientes compram muito menos; uma redução de preço pode vender mais, mas não o bastante para compensar o preço menor. Com demanda inelástica (menos sensível), a empresa pode aumentar o preço com mais segurança. Dois vendedores hipotéticos aumentam o mesmo preço em 10%:</p>
      ${powTable}
      <p>A receita é preço × unidades: os retângulos da figura. O vendedor dos clientes sensíveis perde ${usd(M.REV.before - M.REV.elastic)}; o outro ganha ${usd(M.REV.inelastic - M.REV.before)}. (O exame não pede para calcular a elasticidade.)</p>
      <p><b>A lei limita o poder de precificação:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}, é ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "O mesmo aumento, duas respostas",
  },
  {
    kicker: '2.6', title: "Praça e canais", sub: "diretos e indiretos, e como escolher",
    body: `
      <p class="lede">A <b>praça</b> (place) é onde e como os clientes obtêm um produto: em lojas de varejo, em lojas da própria empresa, por clubes de assinantes ou on-line.</p>
      <p>A praça é definida pelos <b>canais de marketing</b> (ou canais de distribuição) da empresa, a etapa final de uma cadeia de suprimentos: todas as pessoas e empresas necessárias para entregar um produto acabado ao cliente final. Os produtos de consumo percorrem canais <b>empresa-consumidor (B2C)</b>, como sites e lojas de varejo; os produtos empresariais percorrem canais <b>empresa-empresa (B2B)</b>, como distribuidores industriais. Alguns produtos, como medicamentos de prescrição e produtos que apresentam riscos à saúde ou à segurança, precisam por lei passar por canais específicos.</p>
      <p>Um <b>canal direto</b> liga uma empresa a seus clientes sem intermediários. Um <b>canal indireto</b> passa por intermediários, como <b>atacadistas</b> e <b>varejistas</b>, cada um dos quais compra barato e vende mais caro. Um fabricante de mochilas hipotético faz uma mochila de ${usd(M.CHAIN.at(-1)[1])} por ${usd(M.MAKE)}:</p>
      ${chanTable}
      <p>As empresas escolhem comparando os custos e o lucro potencial de cada canal, a experiência que ele dá ao cliente e se alcança os clientes-alvo. Os canais diretos mantêm o controle do preço e da experiência do cliente, mas podem custar mais para montar, alcançar menos pessoas e exigir especialização em vendas e distribuição. Os canais indiretos emprestam a especialização e as redes dos parceiros, cortando custos e alcançando mais clientes, embora distribuidores e espaço de prateleira possam já ser dominados por concorrentes.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "Dois caminhos até o cliente",
  },
  {
    kicker: '2.7', title: "Promoção", sub: "o composto promocional e o marketing digital",
    body: `
      <p class="lede">Uma <b>campanha de marketing</b> é um esforço coordenado para promover um produto com algumas ou todas as cinco ferramentas do <b>composto promocional</b>. Cada uma comunica mensagens que diferenciam produtos, criam fidelidade à marca e aumentam as vendas e a receita.</p>
      ${tbl(['tool', "por exemplo", "escolhida para"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>As ferramentas seguem o modo como os clientes decidem. Uma compra importante pode exigir uma interação detalhada e pessoal: uma <b>apresentação de vendas</b> (sales pitch) é uma breve exposição da proposta de valor do produto. Uma compra de rotina pode ser feita a partir de um anúncio de mídia de massa ou de um panfleto.</p>
      <p>O <b>marketing digital</b> usa a internet e ferramentas digitais (${list(M.DIGITAL)}) para se conectar com os clientes e atendê-los. No início do século 21, as empresas tiraram verba de marketing dos anúncios de jornal, revista, rádio e TV e a passaram para ferramentas digitais. Elas alcançam públicos globais ou segmentos direcionados com mais personalização, a custo menor.</p>
      <p>Também coletam <b>big data</b>: como os clientes respondem e o que os torna mais propensos a comprar. Um e-mail hipotético para ${M.EMAIL.sent.toLocaleString('en-US')} clientes informa ${M.EMAIL.opened.toLocaleString('en-US')} aberturas, ${M.EMAIL.clicked} cliques e ${M.EMAIL.bought} pedidos. A venda pessoal permitia isso em pequena escala; um anúncio de TV ou um outdoor nunca poderia.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "Cinco formas de alcançar um cliente",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "O cliente-alvo: o comprador em torno do qual todo o composto é projetado.", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "Os quatro Ps, cada um um conjunto de decisões tomadas pensando no cliente-alvo.", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "Clientes, cada um um registro de características demográficas e psicográficas.", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "De onde vêm os dados dos clientes: ferramentas digitais, pesquisa tradicional e outras empresas que os vendem.", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "O repositório de dados de clientes da empresa. Protegido, orienta o marketing; desprotegido, pode vazar numa violação.", facts: s => [['state', dat(s).leak > 0.05 ? "violado: registros vazando" : 'collecting']] },
  leak: { text: "Uma violação de dados: registros retirados de um repositório desprotegido, expostos a fraude e roubo de identidade.", facts: () => [["em risco", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `Os ${M.SEG_N} compradores pesquisados pela loja de bicicletas, separados por idade (demográfico) e pelo motivo de pedalar (psicográfico).`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "O segmento-alvo: os compradores com maior probabilidade de comprar um cadeado e pneus para o trajeto diário.", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "O perfil do cliente: um cliente de amostra fictício que representa o segmento-alvo.", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "Os custos do ano para conquistar clientes: publicidade, marketing e vendas.", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "Custo de aquisição de clientes: total dos custos de aquisição ÷ clientes conquistados.", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["com indicações", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `Os gastos de um cliente fiel, ano a ano: ${usd(M.YEAR_SPEND)} por ano durante ${M.LTV.loyal} anos.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["gasto até agora", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["valor do tempo de vida", usd(M.LTV_LOYAL)]]; } },
  once: { text: "Um cliente de uma única compra, que sai depois do primeiro ano.", facts: () => [["valor do tempo de vida", usd(M.LTV_ONCE)]] },
  buyer: { text: "Um consumidor, decidindo: de forma sistemática numa compra grande, por hábito numa pequena.", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "um café: habitual" : "uma casa: racional"]]; } },
  rational: { text: "O processo racional: sistemático e mais bem ajustado às necessidades, mas custoso em tempo.", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "A compra habitual: um passo, sem busca.", facts: () => [['e.g.', "um café a caminho do trabalho"]] },
  influences: { text: "Quatro tipos de fatores que moldam o que um consumidor compra.", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["como", f.eg], ['shape', f.how]]; } },
  buys: { text: "Cada compra: sua semana (momento), a frequência e o tamanho (quantidade).", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "Duas mudanças externas: uma nova tecnologia, depois uma nova lei.", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "Os sete princípios de influência de Cialdini.", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "O consumidor a quem as táticas se dirigem.", facts: () => [] },
  circles: { text: "Três testes de um novo produto.", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "Um produto que vale lançar: desejável, viável e rentável ao mesmo tempo.", facts: () => [] },
  secondary: { text: "Fontes secundárias: publicações e bases de dados governamentais, comerciais e acadêmicas.", facts: () => [['gives', "tamanho do mercado, tendências, segmentos, concorrentes"], ['cost', "mais barata que a pesquisa primária"]] },
  methods: { text: "Métodos de pesquisa primária, dispostos pelos dados que dão: opiniões ou comportamento, poucas pessoas em profundidade ou muitas.", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "A hipótese: o frete grátis (B) vende melhor do que um desconto (A).", facts: () => [["testada por", "um teste A/B"]] },
  abbars: { text: "O teste A/B: cada versão mostrada à metade dos visitantes.", facts: () => [['A', `${M.AB.A} de ${M.AB.visitors} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.B} de ${M.AB.visitors} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `Os ${M.POP_N} clientes da cidade: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "Uma amostra de 10: primeiro de um só café (enviesada), depois em proporção (justa).", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]} mil`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "As seis etapas típicas do desenvolvimento de produto.", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "O produto tomando forma: um MVP na validação, um protótipo no design, unidades acabadas na produção.", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "Vendas ao longo do ciclo de vida do produto (hipotético, mil unidades por ano).", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "Uma marca: um nome e um símbolo que distinguem o produto e criam fidelidade.", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "Um genérico: o mesmo tipo de produto sem a marca, para clientes que põem a economia em primeiro lugar.", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "O custo unitário de produzir e distribuir uma garrafa. Um preço igual ou menor que ele não dá lucro.", facts: () => [["custo unitário", usd(M.UNIT)]] },
  pricebar: { text: "O preço que cada estratégia define; em vermelho acima da linha de custo é lucro por unidade, abaixo dela, prejuízo.", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["fixada em", t.why], ['price', usd(t.price)], ["lucro por unidade", usd(t.price - M.UNIT)]]; } },
  revel: { text: "Receita antes (cinza) e depois de um aumento de 10%, quando os clientes são sensíveis (elásticos).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "O mesmo aumento quando os clientes são menos sensíveis (inelásticos).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `O fabricante: ${usd(M.MAKE)} para fazer cada mochila.`, facts: () => [["lucro direto", usd(M.DIRECT_PROFIT)], ["lucro indireto", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "Um canal direto: o site do próprio fabricante, direto ao cliente.", facts: () => [['price', usd(M.DIRECT.price)], ["custo do canal", `${usd(M.DIRECT.cost)} por unidade`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "Um canal indireto: um atacadista e varejistas entre o fabricante e o cliente.", facts: () => M.CHAIN.map(([k, p]) => [`${k} vende a`, usd(p)]) },
  buyers: { text: "Os clientes finais.", facts: () => [] },
  launchbuyers: { text: "O segmento-alvo, os primeiros clientes do produto lançado.", facts: () => [] },
  biz: { text: "A empresa que conduz a campanha.", facts: () => [] },
  tools: { text: "As cinco ferramentas do composto promocional.", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "Clientes em potencial.", facts: () => [["e-mail enviado", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};

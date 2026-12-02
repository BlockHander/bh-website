// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), f3 = M.f3, pct = x => `${f1(x)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X, 0.6, -2.4], az: 0, el: 54, dist: 104 });
const by = (rows, k) => Object.fromEntries(rows.map(r => [r[k], r])), H = by(M.HDI8, 'name'), Wn = by(M.WOMEN, 'name'), S = by(M.SECTORS, 'name');
const T = { ...by(M.TAKEOFF, 'name'), ...by(M.TAKEOFF, 'country') };
const cu = M.INDUSTRY.copper, dr = M.INDUSTRY.drinks;
const cuP = M.weberPoint(cu.wA, cu.wB, cu.wC), drP = M.weberPoint(dr.wA, dr.wB, dr.wC);
const cuCost = M.weberCost(cuP, cu.wA, cu.wB, cu.wC), drCost = M.weberCost(drP, dr.wA, dr.wB, dr.wC);
const R = M.RICARDO, opp = M.opp;
const blocList = b => b.members.length;
const tierN = k => M.tierCount(M.COVER.to, k), tierN0 = k => M.tierCount(M.COVER.from, k);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Desenvolvimento industrial e econômico", sub: "setores, medidas de desenvolvimento e economia mundial",
    body: `
      <p class="lede">Há dois séculos e meio quase todos na Terra cultivavam a terra, e o país mais rico talvez fosse algumas vezes mais rico que o mais pobre. A indústria, a começar pela Grã-Bretanha, mudou isso: tornou alguns lugares muito mais ricos que outros e, nos últimos cinquenta anos, espalhou fábricas, escritórios e centrais de atendimento pelo mundo.</p>
      <p>Esta unidade pergunta como os geógrafos medem essa desigualdade, por que ela existe e como os lugares tentam mudar sua posição na economia mundial. Começa com a Revolução Industrial e sua difusão; descreve os setores de uma economia e onde se instalam as fábricas; apresenta as medidas de desenvolvimento, incluindo as do lugar das mulheres nele; compara as teorias que tentam explicar o desenvolvimento; e acompanha o comércio, as instituições da economia mundial e o deslocamento da indústria do antigo centro para a Ásia e a América Latina, terminando com o desenvolvimento sustentável.</p>
      <p>A figura é o <b>Índice de Desenvolvimento Humano</b> (a medida do PNUD de saúde, educação e renda) de cada país, tal como mudou de ${M.COVER.from} a ${M.COVER.to}: cada país elevado ao seu valor, ${red('red')} onde é muito alto (0.800 ou mais), papel onde é alto, cinza onde é médio, ${blue('blue')} onde é baixo (abaixo de 0.550). Em ${M.COVER.from}, ${tierN0('vhigh')} países do mapa tinham IDH muito alto e ${tierN0('low')} baixo; em ${M.COVER.to}, ${tierN('vhigh')} e ${tierN('low')}. O IDH do mundo subiu de ${f3(M.val(M.WORLD_HDI, 1990))} para ${f3(M.val(M.WORLD_HDI, 2023))}.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>7.1</td><td>A Revolução Industrial</td></tr>
        <tr><td>7.2</td><td>Setores e padrões econômicos</td></tr>
        <tr><td>7.3</td><td>Medidas de desenvolvimento</td></tr>
        <tr><td>7.4</td><td>Mulheres e desenvolvimento econômico</td></tr>
        <tr><td>7.5</td><td>Teorias do desenvolvimento</td></tr>
        <tr><td>7.6</td><td>Comércio e economia mundial</td></tr>
        <tr><td>7.7</td><td>Mudanças decorrentes da economia mundial</td></tr>
        <tr><td>7.8</td><td>Desenvolvimento sustentável</td></tr>
      </table>
      <p>A Unidade 7 representa cerca de 12–17% da prova AP Human Geography.</p>`,
    cam: { target: [ST.cover, 0, -2.4], az: 0, el: 60, dist: 88 }, lit: 'vhigh', look: {}, scene: 'cover',
    fig: "Desenvolvimento humano, 1990–2023",
  },
  {
    kicker: '7.1', title: "A Revolução Industrial", sub: "das fábricas da Grã-Bretanha para o mundo",
    body: `
      <p class="lede">A Revolução Industrial, a passagem das ferramentas manuais para máquinas movidas a água, carvão e vapor, começou na Grã-Bretanha no fim do século XVIII e se espalhou para fora, primeiro pela Europa e pela América do Norte e depois pelo resto do mundo, criando uma distância entre sociedades industriais e não industriais que é o assunto do restante desta unidade.</p>
      <p><b>Por que a Grã-Bretanha primeiro.</b> A Grã-Bretanha tinha <b>carvão e minério de ferro</b> próximos um do outro, <b>capital</b> do comércio ultramarino e um sistema bancário para emprestá-lo, uma <b>revolução agrícola</b> e o cercamento que liberou trabalhadores rurais para as cidades, rios e canais para transporte barato, um governo estável que protegia a propriedade e as patentes e <b>colônias</b> que forneciam matérias-primas e compravam produtos acabados. A indústria do algodão liderou: a spinning jenny de James Hargreaves (por volta de ${M.INVENT.jenny}), a water frame de Richard Arkwright (${M.INVENT.frame}) e a máquina a vapor aperfeiçoada de James Watt (patenteada em ${M.INVENT.watt}) levaram a fiação para as <b>fábricas</b>, primeiro junto a rios de correnteza rápida e depois, com o vapor, para as regiões carboníferas. Manchester tornou-se a primeira cidade industrial. As ferrovias vieram em seguida: a Liverpool and Manchester Railway foi inaugurada em ${M.INVENT.rail}.</p>
      <p><b>Difusão.</b> A indústria se espalhou por <b>relocação</b> (engenheiros e máquinas britânicos indo para o exterior, muitas vezes contra leis feitas para mantê-los em casa) e por <b>expansão</b> para lugares com carvão, capital e mercados. W. W. Rostow datou a “decolagem” econômica de cada país:</p>
      <table class="data">
        <tr><th>país</th><th>decolagem (Rostow)</th></tr>
        ${M.TAKEOFF.map(t => `<tr><td>${t.name}</td><td>${t.a}${t.b ? `–${t.b}` : ' on'}</td></tr>`).join('')}
      </table>
      <p>(Rostow, <i>The Stages of Economic Growth</i>, 1960; suas datas são aproximadas e debatidas.) O Japão se industrializou depois da Restauração Meiji de ${M.INVENT.meiji}, o primeiro país não ocidental a fazê-lo, copiando deliberadamente a tecnologia ocidental.</p>
      <p><b>Matérias-primas e colonialismo.</b> As fábricas precisavam de muito mais algodão, borracha, juta, óleo de palma e metais do que a Europa cultivava ou extraía, e os Estados industriais usaram seus impérios para obtê-los: algodão cultivado por pessoas escravizadas no Sul dos EUA (que floresceu depois do descaroçador de algodão de Eli Whitney, de ${M.INVENT.gin}), algodão e juta da Índia, borracha do Congo sob trabalho forçado. As colônias também eram <b>mercados</b>: o tecido barato britânico arruinou os tecelões manuais da Índia. As estimativas de Paul Bairoch mostram o resultado:</p>
      <table class="data">
        <tr><th>parcela da manufatura mundial</th>${M.MFG.uk.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Grã-Bretanha</td>${M.MFG.uk.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>Índia</td>${M.MFG.india.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>Estados Unidos</td>${M.MFG.us.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p>(Bairoch, 1982, em Kennedy, <i>The Rise and Fall of the Great Powers</i>, 1987. Estimativas, não medições.)</p>
      <p><b>Consequências.</b> A indústria atraiu pessoas para as cidades (urbanização), levou os países pelo estágio 2 da transição demográfica, criou uma classe trabalhadora e, em reação, sindicatos e novas ideias políticas; poluiu o ar e a água; e deu aos Estados industriais a capacidade de conquistar a maior parte da África e boa parte da Ásia até 1914. O mapa da indústria que ela desenhou (Grã-Bretanha, noroeste da Europa, nordeste dos Estados Unidos, Japão) ainda é o mapa do antigo <b>centro</b>.</p>
      <p>A figura: o mapa de ${M.IR.from} a ${M.IR.to}. Cada país se eleva ${red('red')} a partir de sua data de decolagem; rotas ${blue('blue')} levam matérias-primas aos portos da Europa. No papel milimetrado, a parcela da Grã-Bretanha na manufatura mundial (${red('red')}) sobe enquanto a da Índia (${blue('blue')}) desaba.</p>`,
    cam: EASEL(ST.ir), lit: 'takeoff', look: {}, scene: 'ir',
    fig: "A indústria se espalha a partir da Grã-Bretanha",
  },
  {
    kicker: '7.2', title: "Setores e padrões econômicos", sub: "o que as pessoas fazem e onde a indústria se instala",
    body: `
      <p class="lede">Os empregos de uma economia se dividem em setores, e à medida que um país se desenvolve seus trabalhadores passam do primeiro para os seguintes. O lugar onde uma fábrica se instala depende dos custos de transportar o que ela usa e o que produz, do trabalho e de estar perto de outras empresas.</p>
      <p><b>Os setores.</b> O setor <b>primário</b> tira recursos da terra: agricultura, pesca, silvicultura, mineração. O setor <b>secundário</b> os processa: manufatura, construção, serviços de utilidade pública. O setor <b>terciário</b> presta <b>serviços</b>: comércio, transporte, saúde, turismo. Alguns geógrafos separam o setor <b>quaternário</b> (informação e conhecimento: pesquisa, finanças, software, consultoria) e o <b>quinário</b> (as decisões de mais alto nível: executivos, altos funcionários do governo, dirigentes de universidades e laboratórios de pesquisa).</p>
      <table class="data">
        <tr><th>parcela dos empregos, ${M.SECTOR_YEAR}</th><th>primário</th><th>secundário</th><th>terciário</th></tr>
        ${M.SECTORS.map(r => `<tr><td>${r.name}</td><td>${pct(r.p)}</td><td>${pct(r.s)}</td><td>${pct(r.t)}</td></tr>`).join('')}
      </table>
      <p>(Estimativas modeladas da OIT, pelo Banco Mundial. A agricultura representa o setor primário, a indústria o secundário e os serviços o restante.) O padrão: nos países menos desenvolvidos a maioria das pessoas cultiva a terra; países em industrialização, como a China, têm as maiores parcelas no setor secundário; nos mais desenvolvidos, cerca de três quartos ou mais trabalham em serviços, e menos de um em cinquenta cultiva a terra. Mesmo na Alemanha, uma potência industrial, apenas ${pct(S['Germany'].s)} dos empregos são industriais.</p>
      <p><b>Pontos de ruptura de carga (break-of-bulk).</b> Um <b>ponto de ruptura de carga</b> é onde as mercadorias passam de um modo de transporte para outro: do navio para o trem ou o caminhão em um porto, do trem para o caminhão em um pátio ferroviário. Como a carga precisa ser manuseada ali de qualquer maneira, a indústria costuma se instalar nesses pontos: refinarias, siderúrgicas e fábricas de montagem se concentram em portos como Roterdã, Singapura e Xangai. A conteinerização tornou a transferência muito mais barata.</p>
      <p><b>A teoria do custo mínimo de Weber.</b> Alfred Weber (1909) argumentou que uma empresa se instala onde seus custos totais são menores, considerando três fatores:</p>
      <p>1. <b>Transporte</b>, o mais importante: o custo de levar os insumos à fábrica e o produto ao mercado, por peso e distância. Em uma indústria que <b>reduz o peso</b> (bulk-reducing), os insumos pesam mais que o produto, por isso a fábrica fica perto dos insumos: fundição de cobre (o minério é em sua maior parte rocha sem valor), serrarias, fábricas de papel, beneficiamento de minério. Em uma indústria que <b>ganha peso</b> (bulk-gaining), o produto pesa mais (em geral porque se acrescenta um insumo onipresente, como a água), por isso a fábrica fica perto do mercado: engarrafamento de refrigerantes e cerveja, mistura de cimento. Os produtos perecíveis (pão, jornais) também se instalam perto dos mercados.</p>
      <p>2. <b>Trabalho</b>: um local com mão de obra barata ou qualificada pode afastar uma fábrica do ponto de menor custo de transporte, se a economia superar o frete extra. Por isso as indústrias que usam muita mão de obra, como a de roupas, se mudaram para países de salários baixos.</p>
      <p>3. <b>Aglomeração</b>: empresas agrupadas compartilham fornecedores, trabalhadores qualificados e infraestrutura, o que reduz custos (antes os fabricantes de automóveis de Detroit; hoje o Vale do Silício). Aglomeração demais traz a <b>desaglomeração</b>: congestionamento, aluguéis e salários altos empurram as empresas para fora.</p>
      <p>Na região hipotética da figura, os insumos ficam a ${M.WEBER.B[0]} km um do outro e o mercado a ${Math.round(M.dKm(M.WEBER.A, M.WEBER.C))} km de cada um. A fundição de cobre usa ${cu.wA} t de minério e ${cu.wB} t de carvão por tonelada de cobre: a atração do minério supera as outras duas juntas, de modo que o local de menor custo é a mina, a US$${cuCost.toFixed(0)} por tonelada (a US$${M.WEBER.RATE} por tonelada-km). O engarrafamento usa ${dr.wA} t de xarope e ${dr.wB} t de latas por tonelada de bebidas: o local de menor custo é o mercado, a US$${drCost.toFixed(0)}.</p>
      <p><b>Limitações.</b> Weber supôs uma planície plana e uniforme, um só mercado e custos de transporte que sobem de modo uniforme com a distância. Hoje o transporte é barato em relação a outros custos, os governos oferecem isenções fiscais e subsídios, muitas empresas são <b>footloose</b> (livres de localização: empresas de alta tecnologia e de serviços, cujos insumos e produtos são leves) e as cadeias de suprimento globais dividem um só produto entre muitos locais.</p>
      <p>A figura: à esquerda, a parcela dos empregos em cada setor, ${M.SECTOR_YEAR}, construída setor por setor (cinza o primário, ${blue('blue')} o secundário, ${red('red')} o terciário). À direita, o triângulo de Weber: cada haste puxa com suas toneladas, e a fábrica ${red('red')} desliza da mina para o mercado à medida que a indústria passa de redutora a ganhadora de peso.</p>`,
    cam: { target: [ST.sectors - 3.0, 3.0, 0], az: 0, el: 16, dist: 72 }, lit: 'factory', look: {}, scene: 'sectors',
    fig: "Setores e o triângulo de Weber",
  },
  {
    kicker: '7.3', title: "Medidas de desenvolvimento", sub: "renda, estrutura, desigualdade e o IDH",
    body: `
      <p class="lede">Desenvolvimento é um processo de melhoria das condições materiais das pessoas, e nenhum número isolado o capta. Os geógrafos combinam medidas econômicas (produção e renda), sociais (saúde e educação) e de desigualdade, cada uma com seus limites.</p>
      <p><b>Medidas econômicas.</b> O <b>produto interno bruto (PIB)</b> é o valor de todos os bens e serviços finais produzidos em um país em um ano. O <b>produto nacional bruto (PNB)</b>, hoje geralmente chamado de <b>renda nacional bruta (RNB)</b>, conta o que os residentes e as empresas de um país ganham, no país ou no exterior. Dividida pela população e ajustada pela <b>paridade do poder de compra (PPC)</b>, o custo de vida, a RNB per capita compara as rendas médias. A <b>estrutura setorial</b> de uma economia (7.2) é outra medida: quanto mais pessoas cultivam a terra, menos desenvolvido é o país, em regra. Mas os números oficiais deixam de fora a <b>economia informal</b>, trabalho sem imposto e sem registro, como o comércio ambulante, a diária e o trabalho por peça em casa, que a OIT estima que emprega cerca de 58% dos trabalhadores do mundo, e a maior parte nos países de renda baixa.</p>
      <p><b>Distribuição de renda.</b> As médias escondem como a renda é repartida. O <b>coeficiente de Gini</b> vai de 0 (todos têm a mesma renda) a 1 (uma pessoa tem tudo):</p>
      <table class="data">
        <tr><th>país</th>${M.GINI.map(([c]) => `<th>${c}</th>`).join('')}</tr>
        <tr><td>Gini (ano da pesquisa)</td>${M.GINI.map(([, y, g]) => `<td>${g.toFixed(2)} (${y})</td>`).join('')}</tr>
      </table>
      <p>(Poverty and Inequality Platform do Banco Mundial.)</p>
      <p><b>Medidas sociais.</b> À medida que os países se desenvolvem, a <b>taxa de fecundidade total</b> e a <b>taxa de mortalidade infantil</b> caem, e a <b>alfabetização</b>, a matrícula escolar e a expectativa de vida sobem. Elas acompanham de perto o desenvolvimento porque refletem juntas a saúde, a educação, a condição das mulheres e a renda.</p>
      <p><b>O Índice de Desenvolvimento Humano.</b> O IDH do Programa das Nações Unidas para o Desenvolvimento (desde 1990) combina três dimensões, cada uma convertida em um índice de 0 a 1 entre limites fixos: uma vida longa e saudável (expectativa de vida ao nascer, de ${M.GOAL.le[0]} a ${M.GOAL.le[1]} anos), conhecimento (anos esperados de escolaridade de uma criança, até ${M.GOAL.eys}, e média de anos de escolaridade dos adultos, até ${M.GOAL.mys}) e um padrão de vida decente (RNB por pessoa, PPC, em escala logarítmica de US$${n(M.GOAL.gni[0])} a US$${n(M.GOAL.gni[1])}). O IDH é a <b>média geométrica</b> das três: um país não pode compensar a saúde precária com renda alta.</p>
      <table class="data">
        <tr><th>2023</th><th>expectativa de vida</th><th>escolaridade esperada / média</th><th>RNB por pessoa (US$ PPC)</th><th>IDH</th><th>posição</th></tr>
        ${M.HDI8.map(r => `<tr><td>${r.name}</td><td>${f1(r.le)}</td><td>${f1(r.eys)} / ${f1(r.mys)}</td><td>${n(r.gni)}</td><td>${f3(r.hdi)}</td><td>${r.rank}</td></tr>`).join('')}
      </table>
      <p>(PNUD, <i>Human Development Report 2025</i>, dados de 2023, de 193 países.) Os grupos: muito alto, 0.800 ou mais; alto, 0.700–0.799; médio, 0.550–0.699; baixo, abaixo de 0.550.</p>
      <p><b>Limitações.</b> O IDH é uma média nacional: esconde as diferenças entre regiões, entre cidade e campo, entre ricos e pobres. O <b>IDH ajustado à desigualdade</b> desconta cada dimensão conforme o grau de desigualdade em que é repartida: o ${f3(H['United States'].hdi)} dos Estados Unidos cai para ${f3(H['United States'].ihdi)}, o ${f3(H['Brazil'].hdi)} do Brasil para ${f3(H['Brazil'].ihdi)}. Ele também deixa de fora a liberdade política, o meio ambiente e o trabalho não remunerado. O <b>Índice de Desigualdade de Gênero (GII)</b> (7.4) mede as diferenças entre mulheres e homens.</p>
      <p>A figura: para cada país, seus três índices (cinza: saúde, educação, renda), depois o IDH ${red('red')}, a média geométrica deles, e então o IDH ${blue('blue')} ajustado à desigualdade, sempre menor.</p>`,
    cam: { target: [ST.measures, 3.0, 0], az: 0, el: 8, dist: 64 }, lit: 'hdibar', look: {}, scene: 'measures',
    fig: "O IDH e suas partes",
  },
  {
    kicker: '7.4', title: "Mulheres e desenvolvimento econômico", sub: "diferenças no trabalho, na remuneração, na saúde e no poder",
    body: `
      <p class="lede">O papel das mulheres muda à medida que os países se desenvolvem, mas não de modo uniforme: as mulheres fazem a maior parte do trabalho não remunerado do mundo, ganham menos que os homens em quase toda parte e, em muitos países, são mantidas fora do trabalho remunerado, das escolas ou da política. Reduzir essas diferenças já é desenvolvimento.</p>
      <p><b>Medir as diferenças.</b> O <b>Índice de Desigualdade de Gênero (GII)</b> do PNUD vai de 0 (mulheres e homens se saem igualmente) a 1 (o mais desigual possível) em três dimensões: <b>saúde reprodutiva</b> (mortes maternas por 100,000 nascidos vivos e nascimentos por 1,000 mulheres de 15–19 anos), <b>empoderamento</b> (parcela de cadeiras das mulheres no parlamento e parcela de mulheres e homens com algum ensino secundário) e <b>mercado de trabalho</b> (participação de mulheres e homens na força de trabalho). O ${f3(M.GII_BEST.gii)} da Dinamarca é o mais baixo.</p>
      <table class="data">
        <tr><th>2023</th><th>força de trabalho, mulheres / homens</th><th>mortes maternas</th><th>parlamento, mulheres</th><th>GII (posição)</th></tr>
        ${M.WOMEN.map(r => `<tr><td>${r.name}</td><td>${f1(r.f)}% / ${f1(r.m)}%</td><td>${n(r.mmr)}</td><td>${f1(r.seats)}%</td><td>${f3(r.gii)} (${r.rank})</td></tr>`).join('')}
      </table>
      <p>(PNUD, <i>Human Development Report 2025</i>; mortes maternas por 100,000 nascidos vivos; o Iêmen ocupa o último lugar entre os ${Wn['Yemen'].rank} países que o GII classifica.) Só a participação engana: na Nigéria, ${pct(Wn['Nigeria'].f)} das mulheres trabalham, em sua maioria na agricultura de subsistência e no comércio informal, mas sua mortalidade materna e a parcela minúscula de mulheres no parlamento lhe dão um dos piores GII. No Egito e no Iêmen, poucas mulheres têm trabalho remunerado.</p>
      <p><b>Papéis em mudança.</b> À medida que os países se industrializam e se urbanizam, mais mulheres vão à escola, casam mais tarde, têm menos filhos e assumem empregos remunerados. As fábricas de exportação (7.7) costumam contratar sobretudo mulheres jovens: as trabalhadoras de confecções de Bangladesh, as linhas de montagem das maquiladoras do México. Esses empregos trazem renda e independência, mas também salários baixos, jornadas longas e prédios inseguros. As barreiras permanecem em toda parte: a <b>diferença salarial</b>, o trabalho de cuidado não remunerado, leis que limitam o que as mulheres podem possuir ou fazer e o “teto de vidro” nos cargos quinários.</p>
      <p><b>Microcrédito.</b> Os <b>microempréstimos</b> são empréstimos pequenos, muitas vezes de poucas centenas de dólares, a pessoas pobres demais para um banco comum, para abrir ou ampliar um pequeno negócio. Muhammad Yunus começou a emprestar em Bangladesh em ${M.GRAMEEN.project}; o <b>Grameen Bank</b> tornou-se um banco em ${M.GRAMEEN.bank}, empresta quase só a mulheres e se baseia em grupos de tomadoras que se avalizam umas às outras em vez de garantias. Yunus e o banco dividiram o Prêmio Nobel da Paz em ${M.GRAMEEN.nobel}. Os críticos apontam juros altos, tomadores que pegam novos empréstimos para pagar os antigos e estudos cuidadosos que encontram efeitos menores sobre a pobreza do que se esperava; os defensores destacam o maior controle das mulheres sobre o dinheiro da casa.</p>
      <p>A figura: a participação das mulheres na força de trabalho (${red('red')}) ao lado da dos homens (${blue('blue')}), com o GII de cada país acima; à direita, uma instituição de microcrédito (${blue('blue')}) empresta a seis mulheres, e cada empréstimo volta pago.</p>`,
    cam: { target: [ST.women - 1.4, 2.6, 0.2], az: 0, el: 18, dist: 62 }, lit: 'women', look: {}, scene: 'women',
    fig: "Mulheres no trabalho",
  },
  {
    kicker: '7.5', title: "Teorias do desenvolvimento", sub: "estágios, sistemas e dependência",
    body: `
      <p class="lede">Por que alguns países são ricos e outros pobres, e os pobres conseguem alcançar os ricos? Rostow dizia que todo país sobe a mesma escada; Wallerstein e os teóricos da dependência diziam que a própria economia mundial mantém alguns países na base.</p>
      <p><b>As etapas do crescimento econômico de Rostow</b> (1960). W. W. Rostow, economista americano que escrevia durante a Guerra Fria, descreveu cinco etapas:</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.STAGES.map((s, k) => `<tr><td>${k + 1}. ${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>A Grã-Bretanha decolou em ${T['Great Britain'].a}–${T['Great Britain'].b}, os Estados Unidos em ${T['United States'].a}–${T['United States'].b}, o Japão em ${T['Japan'].a}–${T['Japan'].b} (7.1). O modelo é uma teoria da <b>modernização</b>: os países pobres devem poupar, investir, comerciar e copiar o caminho dos ricos. <b>Críticas:</b> baseia-se na experiência dos Estados Unidos e da Europa Ocidental; supõe que todo país parte do mesmo ponto, ignorando o colonialismo, que construiu a decolagem dos países ricos em parte sobre os recursos dos países pobres; trata o consumo de massa como meta, ignorando os limites ambientais; e diz pouco sobre por que alguns países nunca decolam.</p>
      <p><b>A teoria do sistema-mundo de Wallerstein</b> (${M.WALLERSTEIN}). Immanuel Wallerstein argumentou que, desde os anos 1500, existe uma única economia mundial capitalista, dividida não em países separados em etapas separadas, mas em camadas conectadas:</p>
      <p>• o <b>centro</b>: salários altos, alta tecnologia, produção intensiva em capital e controle das finanças e do comércio;<br>• a <b>periferia</b>: salários baixos, trabalho intensivo em mão de obra, matérias-primas e bens simples para exportação, muitas vezes ex-colônias;<br>• a <b>semiperiferia</b>: países em industrialização explorados pelo centro enquanto exploram a periferia, como China, Índia, Brasil e México.</p>
      <p>A riqueza flui da periferia para o centro porque o centro vende bens de alto valor e compra bens de baixo valor. Os países podem mudar de posição: a Coreia do Sul passou da periferia ao centro em uma geração. Os críticos dizem que o modelo é muito centrado na economia, subestima a cultura e a política e que as camadas são difíceis de delimitar.</p>
      <p><b>Teoria da dependência.</b> Raúl Prebisch, Andre Gunder Frank e outros argumentaram que o colonialismo deixou os países pobres <b>dependentes</b>: suas economias foram construídas para exportar matérias-primas aos colonizadores, e a independência não mudou isso. Como as matérias-primas compram cada vez menos bens manufaturados ao longo do tempo (a deterioração dos termos de troca), a periferia continua pobre; o desenvolvimento exige romper a dependência, por exemplo pela substituição de importações (produzir internamente o que era importado), como governos latino-americanos tentaram dos anos 1950 aos anos 1980.</p>
      <p><b>Dependência de commodities.</b> Um país é dependente de commodities quando matérias-primas compõem a maior parte de suas exportações (a UNCTAD usa mais de 60% das exportações de mercadorias): o cobre da Zâmbia, o petróleo da Nigéria, o cacau da Costa do Marfim. Essas economias vivem altos e baixos conforme os preços mundiais, e a receita das exportações muitas vezes fica nas mãos de poucos. A <b>maldição dos recursos</b> é o paradoxo de que grandes jazidas costumam trazer crescimento mais lento, corrupção e conflito.</p>
      <p>A figura: uma classificação comum do sistema-mundo (${red('red')} centro, papel semiperiferia, ${blue('blue')} periferia; a teoria não dá uma lista oficial), com as matérias-primas indo para o centro (${blue('blue')}) e os bens acabados voltando (${red('red')}); na frente, as cinco escadas de Rostow, com um país (${red('red')}) subindo por elas.</p>
`,
    cam: { target: [ST.theory, 0, 5.2], az: 0, el: 52, dist: 118 }, lit: 'core', look: {}, scene: 'theory',
    fig: "Centro, periferia e a escada de Rostow",
  },
  {
    kicker: '7.6', title: "Comércio e economia mundial", sub: "vantagem comparativa, instituições e blocos",
    body: `
      <p class="lede">Os países comerciam porque os lugares são diferentes, e o comércio permite que cada um se especialize. Desde 1945, e sobretudo desde os anos 1980, instituições e acordos internacionais reduziram as barreiras ao comércio e ao capital, unindo as economias, de modo que uma crise em uma delas agora se espalha para todas.</p>
      <p><b>Complementaridade</b> (Edward Ullman): o comércio acontece quando um lugar tem excedente de algo que falta a outro: petróleo por trigo, café por máquinas. <b>Vantagem comparativa</b> (David Ricardo, 1817): um país ganha ao se especializar no que lhe custa menos abrir mão de produzir, mesmo que outro país produza tudo com mais eficiência. O exemplo do próprio Ricardo, em anos de trabalho:</p>
      <table class="data">
        <tr><th></th><th>tecido</th><th>vinho</th></tr>
        <tr><td>Inglaterra</td><td>${R.england.cloth}</td><td>${R.england.wine}</td></tr>
        <tr><td>Portugal</td><td>${R.portugal.cloth}</td><td>${R.portugal.wine}</td></tr>
      </table>
      <p>Portugal produz os dois mais barato (uma <b>vantagem absoluta</b> em ambos). Mas uma unidade de vinho custa a Portugal ${opp('portugal', 'wine').toFixed(2)} unidades de tecido deixadas de produzir e à Inglaterra ${opp('england', 'wine').toFixed(2)}, então Portugal deve produzir vinho; o tecido custa à Inglaterra ${opp('england', 'cloth').toFixed(2)} de vinho e a Portugal ${opp('portugal', 'cloth').toFixed(2)}, então a Inglaterra deve produzir tecido. Cada um troca com o outro, e ambos terminam com mais de ambos os produtos.</p>
      <p><b>Políticas neoliberais.</b> A partir dos anos 1980, muitos governos adotaram o <b>neoliberalismo</b>: livre comércio, privatização de empresas estatais, desregulamentação e menos gastos públicos. Os países pobres, na crise da dívida dos anos 1980, muitas vezes tiveram de adotá-las como <b>programas de ajuste estrutural</b>, condições dos empréstimos. Os defensores lhes atribuem crescimento e bens mais baratos; os críticos, cortes na saúde e na educação, perda de empregos e desigualdade crescente.</p>
      <p><b>As instituições.</b> O <b>Fundo Monetário Internacional</b> (FMI) empresta a países em crise financeira, e o <b>Banco Mundial</b> empresta para projetos de desenvolvimento; ambos foram planejados em Bretton Woods, em ${M.INSTITUTIONS[0].y}. A <b>Organização Mundial do Comércio</b> (OMC) substituiu o Acordo Geral de Tarifas e Comércio em ${M.INSTITUTIONS[1].y}; ela negocia tarifas menores e julga disputas comerciais.</p>
      <p><b>Blocos regionais.</b> Países vizinhos também reduzem barreiras entre si:</p>
      <table class="data">
        <tr><th>bloco</th><th>desde</th><th></th></tr>
        ${M.BLOCS.map(b => `<tr><td>${b.name}</td><td>${b.y}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>A <b>União Europeia</b> vai mais longe: um mercado único de bens, serviços, dinheiro e pessoas, e a maioria dos membros compartilha o euro. A <b>OPEP</b>, fundada em Bagdá em ${M.BLOCS.find(b => b.key === 'opec').y}, é diferente: um <b>cartel</b> de exportadores de petróleo que coordena a produção para influenciar o preço mundial, como no embargo de 1973. Os <b>microcréditos</b> (7.4) são outro caminho paralelo às grandes instituições: crédito direto para os mais pobres.</p>
      <p><b>Interdependência.</b> A economia mundial é hoje um só sistema: a crise financeira de 2008, iniciada no crédito hipotecário americano, tornou-se uma recessão global em poucos meses; as cadeias de suprimento se romperam no mundo todo durante a pandemia de COVID-19.</p>
      <p>A figura: cada bloco se eleva ${red('red')} por vez (os outros em cinza); ${blue('blue')} marcadores indicam o FMI e o Banco Mundial em Washington e a OMC em Genebra.</p>
`,
    cam: MAP(ST.trade), lit: 'eu', look: {}, scene: 'trade',
    fig: "Blocos comerciais",
  },
  {
    kicker: '7.7', title: "Mudanças resultantes da economia mundial", sub: "terceirização, desindustrialização e novas zonas industriais",
    body: `
      <p class="lede">Transporte barato, contêineres e comunicações permitiram que as empresas dividissem a produção pelo mundo. O trabalho fabril saiu do antigo centro para países de salários mais baixos na Ásia e na América Latina, o centro passou para os serviços e a alta tecnologia, e os governos passaram a competir para atrair investimentos.</p>
      <p><b>Terceirização e desindustrialização.</b> <b>Terceirizar</b> é entregar o trabalho a outra empresa, e <b>deslocalizar</b> (offshoring) é levá-lo para o exterior. Com a saída da manufatura, as antigas regiões industriais se <b>desindustrializaram</b>: o Cinturão da Ferrugem americano (Detroit, Pittsburgh, Cleveland), o norte da Inglaterra, o Ruhr. A participação da indústria nos empregos do Reino Unido caiu de ${pct(M.INDS['United Kingdom'][0])} em 1991 para ${pct(M.INDS['United Kingdom'][3])} em 2023, e nos Estados Unidos de ${pct(M.INDS['USA'][0])} para ${pct(M.INDS['USA'][3])}, enquanto a da China subiu de ${pct(M.INDS['China'][0])} para ${pct(M.INDS['China'][3])} e a do Vietnã de ${pct(M.INDS['Vietnam'][0])} para ${pct(M.INDS['Vietnam'][3])} (OIT via Banco Mundial). Essa <b>reestruturação econômica</b> rumo aos serviços deixou muitas cidades com fábricas vazias, empregos perdidos e população em queda.</p>
      <p><b>Uma nova divisão internacional do trabalho.</b> Na antiga, o centro fabricava bens e a periferia fornecia matérias-primas. Na nova, o centro fica com pesquisa, design, finanças e gestão (trabalho quaternário e quinário), enquanto a montagem e, cada vez mais, os serviços de rotina (call centers, digitação de dados, software) vão para onde a mão de obra é mais barata. Um smartphone pode ser projetado na Califórnia, ter seus chips fabricados em Taiwan e na Coreia do Sul e ser montado na China ou na Índia.</p>
      <p><b>Crescimento de alta tecnologia.</b> As indústrias do conhecimento se concentram onde há universidades, capital de risco e trabalhadores qualificados: o Vale do Silício, a região de Boston, Bangalore, Shenzhen. Um <b>polo de crescimento</b> (François Perroux) é um agrupamento desse tipo, que atrai empresas relacionadas e espalha o crescimento por sua região.</p>
      <p><b>Zonas francas de exportação.</b> Os governos atraem fábricas estrangeiras com zonas de impostos e tarifas baixos e pouca regulamentação:</p>
      <table class="data">
        <tr><th>lugar</th><th>tipo</th><th>desde</th><th></th></tr>
        ${M.ZONES.map(z => `<tr><td>${z.name}</td><td>${z.kind}</td><td>${z.y}</td><td>${z.what}</td></tr>`).join('')}
      </table>
      <p>As <b>maquiladoras</b> são as fábricas do México (a maioria perto da fronteira com os EUA) que montam peças importadas sem tarifas para reexportação; o NAFTA (1994) as multiplicou. As <b>zonas econômicas especiais</b> da China abriram o país ao investimento estrangeiro a partir de 1980. As <b>zonas de livre comércio</b> permitem que mercadorias entrem, sejam processadas e saiam sem tarifas. Os empregos são reais; os custos também: salários baixos, sindicatos fracos e trabalho inseguro, como quando o edifício de confecções Rana Plaza desabou perto de Daca em ${M.RANA.y}, matando ${n(M.RANA.dead)} pessoas.</p>
      <p><b>Fordismo e pós-fordismo.</b> O <b>fordismo</b>, de acordo com a linha de montagem móvel de Henry Ford, de 1913, significava produção em massa de bens padronizados por trabalhadores não qualificados em enormes fábricas. A produção <b>pós-fordista</b> é flexível: lotes menores, equipes qualificadas, terceirização e entrega <b>just-in-time</b> (da Toyota), em que as peças chegam conforme são necessárias, em vez de ficarem estocadas. O just-in-time reduz custos e aproxima os fornecedores das fábricas de montagem, mas um único elo rompido (um incêndio, uma greve, uma pandemia) pode parar toda a cadeia.</p>
      <p><b>O efeito multiplicador.</b> Novos empregos básicos (os que exportam bens ou serviços para fora da região) criam mais empregos: uma fábrica de automóveis atrai fornecedores de peças, e os gastos de seus trabalhadores sustentam lojas e serviços. Fechar uma fábrica faz o multiplicador funcionar ao contrário.</p>
      <p>A figura: cada país se eleva até a participação da indústria em seus empregos à medida que os anos vão de ${M.CHANGE.from} a ${M.CHANGE.to}, ${red('red')} onde essa participação caiu, ${blue('blue')} onde subiu; ${blue('blue')} marcadores indicam as zonas de exportação e os polos de terceirização. No gráfico, o Reino Unido (${red('red')}) e a China (${blue('blue')}).</p>
`,
    cam: EASEL(ST.change), lit: 'deind', look: {}, scene: 'change',
    fig: "A indústria se desloca",
  },
  {
    kicker: '7.8', title: "Desenvolvimento sustentável", sub: "atender às necessidades de hoje sem gastar as de amanhã",
    body: `
      <p class="lede">O desenvolvimento tirou bilhões de pessoas da pobreza, mas também esgotou recursos e mudou o clima. O desenvolvimento sustentável tenta fazer o primeiro sem o segundo.</p>
      <p><b>A ideia.</b> O Relatório Brundtland da ONU (1987) definiu o <b>desenvolvimento sustentável</b> como o desenvolvimento que “atende às necessidades do presente sem comprometer a capacidade das gerações futuras de atenderem às suas próprias necessidades”. Ele une três objetivos: crescimento econômico, equidade social e proteção ambiental.</p>
      <p><b>Os Objetivos de Desenvolvimento Sustentável.</b> Os Objetivos de Desenvolvimento do Milênio da ONU (${M.SDG.mdg}–${M.SDG.adopted}) foram seguidos pelos <b>Objetivos de Desenvolvimento Sustentável</b>, adotados por todos os membros da ONU em ${M.SDG.adopted} para ${M.SDG.target}: ${M.SDGS.length} objetivos e 169 metas, do fim da pobreza e da fome à ação climática e à vida na água:</p>
      <table class="data">
        ${[0, 1, 2, 3, 4, 5].map(r => `<tr>${[0, 1, 2].map(c => { const i = c * 6 + r; return i < M.SDGS.length ? `<td>${i + 1}. ${M.SDGS[i]}</td>` : '<td></td>'; }).join('')}</tr>`).join('')}
      </table>
      <p>O progresso é desigual. A parcela da população mundial em extrema pobreza (menos de US$ 3 por dia) caiu de ${pct(M.val(M.POVERTY, 1990))} em 1990 para ${pct(M.val(M.POVERTY, 2019))} em 2019, subiu na pandemia e era ${pct(M.val(M.POVERTY, 2024))} em 2024 (Banco Mundial); nesse ritmo, a meta do Banco Mundial de menos de ${M.POV_GOAL}% até ${M.SDG.target} não será cumprida, e a maioria dos extremamente pobres vive hoje na África Subsaariana.</p>
      <p><b>Esgotamento de recursos.</b> O crescimento consome recursos não renováveis (petróleo, gás, carvão, metais) e pode esgotar os renováveis mais rápido do que eles se recuperam: aquíferos como o Ogallala, sob as Grandes Planícies, pesqueiros como o bacalhau de Grand Banks, que entrou em colapso no início dos anos 1990, e florestas tropicais. A queima de combustíveis fósseis impulsiona a <b>mudança climática</b>, cujos danos atingem com mais força os países pobres, que menos emitiram.</p>
      <p><b>Respostas.</b> Energia renovável (solar, eólica, hidrelétrica), reciclagem e <b>economia circular</b>, agricultura e pesca sustentáveis com cotas, e acordos internacionais como o Acordo de Paris (2015). O <b>ecoturismo</b>, viagem para conhecer áreas naturais que financia sua proteção e a renda local, é uma estratégia de desenvolvimento: a Costa Rica construiu uma economia turística sobre seus parques nacionais e florestas tropicais, e Ruanda sobre os gorilas-das-montanhas. Mal feito, traz multidões, poluição e lucros que saem do país.</p>
      <p>A figura: os ${M.SDGS.length} objetivos, cada um aceso ${red('red')} por vez; no gráfico, a parcela da população mundial em extrema pobreza (${red('red')}) desde 1990, o ano em que as metas foram adotadas (${blue('blue')}) e a meta para ${M.SDG.target}.</p>
`,
    cam: { target: [ST.sdg - 1.0, 3.0, 0.4], az: 0, el: 12, dist: 62 }, lit: 'goals', look: {}, scene: 'sdg',
    fig: "As metas para 2030",
  },
];

const yearIs = y => `${Math.floor(y)}`;
export const PLATES = {
  ...Object.fromEntries(M.TIERS.map(t => [t.key, { text: `Países de desenvolvimento humano ${t.name} (RDH do PNUD 2025), cada um elevado até seu IDH conforme os anos passam de 1990 a 2023.`, facts: s => { const y = M.coverYear(s.c); return [['year', yearIs(y)], ["países no mapa", `${M.tierCount(y, t.key)}`], ["IDH mundial", f3(M.at(M.WORLD_HDI, y))]]; } }])),
  takeoff: { text: "Cada país se eleva a partir da data de decolagem na tabela de Rostow: primeiro a Grã-Bretanha, depois Bélgica, França, Estados Unidos e Alemanha, depois Suécia, Japão, Rússia e Canadá e, no século XX, Argentina, Turquia, Índia e China.", facts: s => { const y = M.irYear(s.c), done = M.TAKEOFF.filter(t => t.a <= y); return [['year', yearIs(y)], ["decolou", `${done.length} of ${M.TAKEOFF.length}`], ['latest', done.length ? `${done[done.length - 1].name}, ${done[done.length - 1].a}` : '—']]; } },
  raw: { text: "Matérias-primas enviadas às fábricas e usinas da Europa: algodão americano cultivado por escravizados, algodão e juta da Índia pelo Canal de Suez, borracha do Congo sob trabalho forçado.", facts: () => M.RAW.map(r => [`${r.name}, ${r.y}`, r.who]) },
  manchester: { text: "Manchester, onde as fábricas de algodão funcionaram pela primeira vez a vapor: a primeira cidade industrial do mundo.", facts: () => [["water frame", `${M.INVENT.frame}`], ["ferrovia para Liverpool", `${M.INVENT.rail}`]] },
  mfguk: { text: "Participação da Grã-Bretanha na produção industrial mundial (estimativas de Bairoch), multiplicando-se por dez de 1750 a 1880.", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ["Grã-Bretanha", pct(M.at(M.MFG.uk, y))]]; } },
  mfgindia: { text: "Participação da Índia na produção industrial mundial (Bairoch): seus fiandeiros e tecelões manuais foram superados pelo tecido britânico feito à máquina.", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ['India', pct(M.at(M.MFG.india, y))], ['China', pct(M.at(M.MFG.china, y))]]; } },
  sec_p: { text: "O setor primário: agricultura, pesca, silvicultura e mineração. A maior parte do trabalho nos países menos desenvolvidos.", facts: () => M.SECTORS.map(r => [r.name, pct(r.p)]) },
  sec_s: { text: "O setor secundário: manufatura, construção e serviços de utilidade pública. É maior em países em industrialização, como a China.", facts: () => M.SECTORS.map(r => [r.name, pct(r.s)]) },
  sec_t: { text: "O setor terciário: serviços, incluindo o quaternário (conhecimento) e o quinário (decisões de cúpula). A maior parte do trabalho nos países desenvolvidos.", facts: () => M.SECTORS.map(r => [r.name, pct(r.t)]) },
  weber: { text: "O triângulo de Weber (hipotético): dois insumos e um mercado. Cada haste puxa com as toneladas que carrega por tonelada de produto; o ponto de menor custo equilibra as forças.", facts: s => { const w = M.weberAt(s.c); return [['industry', `${w.ind.name} (${w.ind.kind})`], ["toneladas por tonelada de produto", `${+w.wA.toFixed(2)} + ${+w.wB.toFixed(2)} entram, ${+w.wC.toFixed(2)} sai`]]; } },
  factory: { text: "A fábrica no ponto de menor custo: junto ao insumo quando a atração do insumo supera o resto (perda de peso), junto ao mercado quando a do produto supera (ganho de peso).", facts: s => { const w = M.weberAt(s.c); return [["custo de transporte", `US$${w.cost.toFixed(0)} por tonelada`], ["distância até o mercado", `${Math.round(M.dKm(w.p, M.WEBER.C))} km`]]; } },
  parts: { text: "As três partes do IDH, cada uma um índice de 0 a 1 entre os limites do PNUD: saúde (expectativa de vida), educação (escolaridade) e renda (RNB per capita, em escala logarítmica).", facts: () => M.HDI8.map(r => [r.name, M.parts(r).map(f3).join(' · ')]) },
  hdibar: { text: "O Índice de Desenvolvimento Humano: a média geométrica das três partes (RDH do PNUD 2025, dados de 2023).", facts: () => M.HDI8.map(r => [`${r.name} (posição ${r.rank})`, f3(r.hdi)]) },
  ihdi: { text: "O IDH ajustado à desigualdade: cada parte é descontada conforme a desigualdade com que é distribuída. A diferença em relação ao IDH é a perda causada pela desigualdade.", facts: () => M.HDI8.map(r => [r.name, `${f3(r.ihdi)} (−${Math.round(100 * (1 - r.ihdi / r.hdi))}%)`]) },
  women: { text: "Participação das mulheres na força de trabalho: a parcela de mulheres com 15 anos ou mais que trabalham ou procuram trabalho (RDH do PNUD 2025, dados da OIT).", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.f)}% · GII ${f3(r.gii)}`]) },
  men: { text: "Participação dos homens na força de trabalho, para comparação: maior que a das mulheres em todos os países mostrados.", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.m)}%`]) },
  grameen: { text: "Um microcredor no modelo Grameen: pequenos empréstimos sem garantia, pagos em prestações semanais.", facts: () => [["começou a emprestar", `${M.GRAMEEN.project}`], ["um banco desde", `${M.GRAMEEN.bank}`], ["Prêmio Nobel da Paz", `${M.GRAMEEN.nobel}`]] },
  borrowers: { text: "Tomadoras de empréstimo, quase todas mulheres, em grupos que se avalizam mutuamente em vez de oferecer garantia.", facts: () => [["tomadores mostrados", `${M.LOANS.n}`], ["empréstimos por volta", `${M.LOANS.rounds} each`]] },
  core: { text: "O centro: economias de salários altos, alta tecnologia e uso intensivo de capital, que controlam as finanças e o comércio. Uma classificação ilustrativa.", facts: () => [["estados no mapa", `${M.CORE.length}`], ["por exemplo", "Estados Unidos, Alemanha, Japão"]] },
  semi: { text: "A semiperiferia: economias em industrialização, exploradas pelo centro e que exploram a periferia. Uma classificação ilustrativa.", facts: () => [["estados no mapa", `${M.SEMI.length}`], ["por exemplo", "China, Índia, Brasil, México"]] },
  periphery: { text: "A periferia: economias de salários baixos e trabalho intensivo, que exportam matérias-primas e bens simples, a maioria ex-colônias.", facts: () => [["por exemplo", "Chade, Haiti, Bangladesh, Zâmbia"]] },
  flows: { text: "Troca desigual: as matérias-primas (azul) vão para o centro, os bens acabados e o capital (vermelho) voltam.", facts: () => M.FLOWS.map(f => [f.name, `${f.from} to ${f.to}`]) },
  rostow: { text: "As cinco etapas do crescimento econômico de Rostow (1960): todo país supostamente sobe a mesma escada, da sociedade tradicional ao alto consumo de massa.", facts: s => { const k = Math.round(M.climbAt(s.c)); return [['stage', `${k + 1}. ${M.STAGES[k].name}`], ['', M.STAGES[k].what]]; } },
  ...Object.fromEntries(M.BLOCS.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [['since', `${b.y}`], ['members', `${blocList(b)}`]] }])),
  institutions: { text: "As instituições da economia mundial: o FMI e o Banco Mundial em Washington, a OMC em Genebra.", facts: () => M.INSTITUTIONS.map(r => [`${r.name}, ${r.y}`, r.what]) },
  deind: { text: "Países em que a participação da indústria nos empregos caiu de 1991 a 2023 (OIT via Banco Mundial), cada um elevado até sua participação no ano mostrado.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['United Kingdom', pct(M.indAt(M.INDS['United Kingdom'], y))], ['Germany', pct(M.indAt(M.INDS['Germany'], y))]]; } },
  newind: { text: "Países em que a participação da indústria nos empregos subiu de 1991 a 2023, cada um elevado até sua participação no ano mostrado.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['China', pct(M.indAt(M.INDS['China'], y))], ['Vietnam', pct(M.indAt(M.INDS['Vietnam'], y))]]; } },
  zones: { text: "Zonas francas de exportação e polos de terceirização: maquiladoras, zonas econômicas especiais, EPZs e call centers.", facts: () => M.ZONES.map(z => [`${z.name}, ${z.y}`, z.kind]) },
  ukind: { text: "Participação da indústria nos empregos do Reino Unido, 1991–2023: a desindustrialização.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.UKIND, y))]]; } },
  cnind: { text: "Participação da indústria nos empregos da China, 1991–2023: a oficina do mundo.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.CNIND, y))]]; } },
  poverty: { text: "A parcela da população mundial que vive com menos de US$ 3 por dia (preços de 2021; PIP do Banco Mundial).", facts: s => { const y = M.sdgYear(s.c); return [['year', yearIs(y)], ["em extrema pobreza", pct(M.at(M.POVERTY, y))], ["meta para 2030", `menos de ${M.POV_GOAL}%`]]; } },
  goals: { text: `Os ${M.SDGS.length} Objetivos de Desenvolvimento Sustentável, adotados pela ONU em ${M.SDG.adopted} para ${M.SDG.target}.`, facts: s => { const k = M.sdgLit(s.c); return [['goal', `${k + 1}`], ['', M.SDGS[k]]]; } },
};

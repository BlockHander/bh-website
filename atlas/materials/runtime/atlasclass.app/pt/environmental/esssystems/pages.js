// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Sistemas e sustentabilidade", sub: "perspectivas, sistemas e os limites de um só planeta",
    body: `
<p class="lede">A ciência ambiental estuda como as pessoas e a natureza agem uma sobre a outra. Este capítulo apresenta as três ideias sobre as quais o resto do curso se constrói: perspectivas, sistemas e sustentabilidade.</p>
<p><b>Perspectivas</b> (1.1): as pessoas julgam a mesma floresta, o mesmo rio ou a mesma política de modos diferentes, porque têm sistemas de valores ambientais diferentes.</p>
<p><b>Sistemas</b> (1.2): um lago, uma fazenda ou a Terra inteira podem ser estudados como reservatórios unidos por fluxos, mantidos estáveis ou afastados do equilíbrio por retroalimentação e, às vezes, levados a um novo estado.</p>
<p><b>Sustentabilidade</b> (1.3): usar o capital natural não mais depressa do que ele se renova, entre as necessidades ambientais, sociais e econômicas, e medida com pegadas, limites planetários e a rosquinha (doughnut) da figura: um anel entre o que as pessoas precisam e o que o planeta suporta.</p>
<p>Este capítulo foi escrito para o IB Environmental Systems and Societies (Sistemas Ambientais e Sociedades) (tópico 1, fundamentos).</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "A rosquinha",
  },
  {
    kicker: "1.1 · IB ESS", title: "Perspectivas", sub: "sistemas de valores ambientais",
    body: `
<p class="lede">Uma <b>perspectiva</b> é como uma pessoa vê uma questão. Por baixo dela há uma <b>visão de mundo</b> e, nas questões ambientais, um <b>sistema de valores ambientais</b> (EVS): o conjunto de crenças e valores que molda como uma pessoa ou sociedade trata o meio ambiente.</p>
<p>Um EVS se comporta como um sistema. Suas <b>entradas</b> são a educação, a cultura, a religião, a mídia, a família, as circunstâncias econômicas e políticas e a experiência pessoal; suas <b>saídas</b> são decisões, ações e opiniões. Os EVSs podem mudar ao longo de uma vida, e sociedades inteiras mudam (como muitas fizeram depois dos vazamentos de petróleo, do smog e dos sustos com pesticidas das décadas de 1960 e 1970).</p>
<p>O <b>espectro</b> da figura vai do <b>ecocêntrico</b> ao <b>tecnocêntrico</b>:</p>
<ul>
<li><b>Ecocêntrico:</b> a natureza em primeiro lugar; ela tem valor próprio. ${M.EVS[0].name} sustentam que ${M.EVS[0].view}. ${M.EVS[1].name} favorecem ${M.EVS[1].view}.</li>
<li><b>Antropocêntrico:</b> as pessoas no centro, mas precisando da natureza: ${M.EVS[2].name.toLowerCase()} acreditam ${M.EVS[2].view}.</li>
<li><b>Tecnocêntrico:</b> a tecnologia e o crescimento resolverão os problemas. ${M.EVS[3].name} pensam ${M.EVS[3].view}.</li>
</ul>
<p>Poucas pessoas ficam em um único ponto para todas as questões. A mesma pessoa pode ser ecocêntrica quanto a um bosque local e tecnocêntrica quanto à energia. Os sistemas de valores indígenas, e as ideias religiosas de cuidado com a criação, muitas vezes unem valores espirituais, sociais e ecológicos em uma só visão.</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "O espectro dos sistemas de valores ambientais",
  },
  {
    kicker: "1.2 · IB ESS", title: "Sistemas", sub: "abertos, fechados e isolados",
    body: `
<p class="lede">Um <b>sistema</b> é um conjunto de partes que interagem e formam juntas um todo: reservatórios de matéria e de energia unidos por fluxos. O <b>pensamento sistêmico</b> olha como as partes funcionam em conjunto, e não cada parte isolada.</p>
<p>Todo sistema tem uma <b>fronteira</b>, escolhida por quem o estuda. O que a atravessa define o seu tipo:</p>
<ul>
<li><b>${M.KINDS[0].name}:</b> a energia e a matéria a atravessam. Quase todo ecossistema é aberto: ${M.KINDS[0].eg}. A luz do Sol entra; água, nutrientes e animais vêm e vão.</li>
<li><b>${M.KINDS[1].name}:</b> a energia atravessa, mas a matéria não, então a matéria precisa circular lá dentro. ${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}: a luz do Sol entra, o calor sai, mas quase nenhuma matéria é ganha ou perdida (alguns meteoritos, um pouco de gás escapando para o espaço).</li>
<li><b>${M.KINDS[2].name}:</b> nada atravessa. ${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}.</li>
</ul>
<p>Os sistemas ficam dentro de sistemas: uma lagoa dentro de uma floresta dentro de um bioma dentro da biosfera. A <b>escala</b> escolhida (uma folha, um campo, o planeta) depende da pergunta feita.</p>
<p>Na figura, a energia é vermelha e a matéria azul. Na caixa fechada, a matéria dá voltas e voltas; na isolada, a energia também.</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "Sistemas abertos, fechados e isolados",
  },
  {
    kicker: "1.2 · IB ESS", title: "Reservatórios e fluxos", sub: "transferências e transformações",
    body: `
<p class="lede">Um diagrama de sistema desenha os <b>reservatórios</b> (estoques) como caixas e os <b>fluxos</b> como setas, rotulados como entradas e saídas, com a largura das setas proporcional ao seu tamanho quando os dados permitem.</p>
<p>Os fluxos são de dois tipos:</p>
<ul>
<li>Uma <b>transferência</b> leva matéria ou energia a um novo lugar sem mudá-la: um rio levando água, um herbívoro comendo uma planta (a matéria sobe na cadeia).</li>
<li>Uma <b>transformação</b> muda o seu estado ou forma: a evaporação (líquido em gás), a fotossíntese (energia luminosa em energia química), a decomposição.</li>
</ul>
<p><b>A figura</b> (um lago hipotético, mil m³ por dia). Entradas: o rio ${L.river}, a chuva ${L.rain} em média. Saídas: o riacho de saída ${L.outflow}, a evaporação ${L.evap}. Entradas ${L.inputs} = saídas ${L.outputs}, então, ao longo de um ano, o reservatório se mantém estável em cerca de ${k(L.V)}: um <b>equilíbrio de estado estacionário</b>. A chuva sobe e desce ao longo do ano, e o estoque oscila ${k(L.swing)} para cada lado da sua média e depois volta.</p>
<div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
<p><b>Um mês seco.</b> Se a chuva cair a ${D.rain} por ${D.days} dias, o fluxo líquido é ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} por dia, e o lago perde ${k(-D.change)} mil m³.</p>
<p>O <b>tempo de residência</b> é quanto tempo, em média, a matéria fica em um reservatório: ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} dias para a água deste lago.</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "O balanço hídrico de um lago",
  },
  {
    kicker: "1.2 · IB ESS", title: "Feedback", sub: "negativa e positiva",
    body: `
<p class="lede">A <b>retroalimentação</b> (feedback) ocorre quando uma mudança em um sistema desencadeia efeitos que voltam e agem sobre a própria mudança.</p>
<p>A <b>retroalimentação negativa</b> se opõe à mudança e leva o sistema de volta para onde estava: ela <b>estabiliza</b>. Um par de predador e presa: mais lebres alimentam mais linces, que comem mais lebres, então as lebres diminuem de novo. A temperatura do corpo, mantida pelo suor e pelos calafrios, é outro caso.</p>
<p>A <b>retroalimentação positiva</b> amplifica a mudança e empurra o sistema ainda mais para longe: ela <b>desestabiliza</b>. O aquecimento derrete o gelo marinho; a água aberta, escura, absorve mais luz do Sol que o gelo; isso aquece mais a água e derrete mais gelo. O derretimento do permafrost, que libera metano, é outro caso.</p>
<p><b>A figura, em números.</b> Uma mudança de ${Lo.d0} percorre um ciclo ${Lo.n} vezes. Quando cada volta devolve ${Lo.neg} vezes a mudança (retroalimentação negativa), ela encolhe: ${ser(Lo.neg)}. Quando cada volta devolve ${Lo.pos} vezes a mudança (retroalimentação positiva), ela cresce: ${ser(Lo.pos)}.</p>
<p>A bola em uma tigela rola de volta ao fundo: estável. A bola no alto de uma colina, depois de empurrada, rola para longe cada vez mais depressa: instável. Os sistemas reais geralmente têm os dois tipos de ciclo, e o equilíbrio entre eles decide o que acontece.</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "Retroalimentação negativa e positiva",
  },
  {
    kicker: "1.2 · IB ESS", title: "Equilíbrios e pontos de inflexão", sub: "estados estáveis e a passagem entre eles",
    body: `
<p class="lede">Um <b>equilíbrio</b> é a tendência de um sistema de continuar como está. Os sistemas naturais estão em <b>equilíbrio de estado estacionário</b>: as entradas e as saídas continuam fluindo, e o sistema oscila em torno de uma média. Um <b>equilíbrio estático</b>, sem nada fluindo (uma pedra sobre uma mesa), é raro na natureza.</p>
<p>Um equilíbrio é <b>estável</b> se a retroalimentação negativa traz o sistema de volta depois de uma perturbação e <b>instável</b> se não traz. Alguns sistemas têm mais de um estado estável.</p>
<p>Um <b>ponto de virada</b> é um limiar em que uma pequena mudança adicional joga o sistema em um novo estado, muitas vezes por retroalimentação positiva, e muitas vezes difícil de reverter.</p>
<p><b>A figura</b> (um modelo, em unidades arbitrárias). Um lago raso pode ser límpido, com plantas enraizadas segurando o lodo, ou turvo, espesso de algas. A paisagem <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> tem um vale para cada estado, e a carga de nutrientes <i>p</i> a inclina. À medida que o fósforo sobe, o vale límpido fica raso e desaparece com uma carga de ${r0(P.up)}: o lago vira turvo. Reduzir a carga de volta ao que era não o traz de volta. Só abaixo de ${r0(P.down)} o vale turvo desaparece e o lago volta a ficar límpido. Essa defasagem é a <b>histerese</b>.</p>
<p>Entre os pontos de virada do sistema Terra estão a floresta amazônica virando savana, a morte dos recifes de coral e o derretimento da camada de gelo da Groenlândia além do ponto de recuperação.</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "Um lago com dois estados estáveis",
  },
  {
    kicker: "1.2 · IB ESS", title: "Modelos", sub: "versões simplificadas dos sistemas",
    body: `
<p class="lede">Um <b>modelo</b> é uma versão simplificada de um sistema, usada para entendê-lo e prever como ele vai mudar. Os modelos podem ser físicos (um tanque de água), diagramas (caixas e setas), matemáticos (equações) ou simulações de computador (modelos climáticos).</p>
<p><b>A figura</b> (hipotética). Cervos chegam a uma ilha sem predadores. Um <b>modelo logístico</b> diz que eles crescem a ${De.r} por ano quando são poucos, desacelerando à medida que se aproximam de uma capacidade de suporte de ${De.K}:</p>
<div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
<p>Partindo de ${De.N0}, ele prevê ${r0(De.t6)} cervos depois de 6 anos e chega à metade da capacidade de suporte no ano ${f(De.half, 1)}. As contagens anuais (azuis) se espalham em torno da curva: um inverno rigoroso, uma contagem perdida.</p>
<p><b>Pontos fortes:</b> os modelos tornam os sistemas complexos mais fáceis de entender, permitem testar “e se” sem prejudicar o sistema real e preveem o futuro. <b>Limitações:</b> deixam coisas de fora, repousam em hipóteses e são tão bons quanto os seus dados; modelos diferentes podem dar respostas diferentes, e nenhum é o próprio sistema. Os modelos são julgados pelo quanto correspondem às observações e melhorados quando não correspondem.</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "Um modelo e seus dados",
  },
  {
    kicker: "1.3 · IB ESS", title: "Sustentabilidade", sub: "capital natural e renda natural",
    body: `
<p class="lede">A <b>sustentabilidade</b> é o uso dos recursos de modo que eles possam ser renovados, para que o sistema continue a produzi-los. O <b>desenvolvimento sustentável</b> atende às necessidades do presente sem comprometer a capacidade das gerações futuras de atender às suas (Relatório Brundtland, 1987).</p>
<p>O <b>capital natural</b> é o estoque de recursos naturais capaz de produzir bens e serviços: uma floresta, uma população de peixes, um solo fértil, um aquífero. A <b>renda natural</b> é o rendimento que ele dá: a madeira nova do ano, os peixes nascidos, a água recarregada. Viver de forma sustentável é viver da renda, nunca do capital.</p>
<p><b>A figura</b> (hipotética). Uma floresta guarda ${k(Fo.S0)} m³ de madeira e cresce ${Fo.g * 100}% ao ano: uma renda natural de ${k(Fo.income)} m³. Colher ${Fo.low} m³ por ano leva exatamente a renda, e o estoque continua em ${k(Fo.S0)}. Colher ${Fo.high} m³ por ano come o capital; o crescimento cai à medida que o estoque diminui, e depois de ${Fo.years} anos restam ${k(Fo.end)} m³, os tocos vermelhos.</p>
<div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
<p>O capital natural também dá <b>serviços ecossistêmicos</b> que não são colhidos: controle de enchentes, polinização, água limpa, regulação do clima. Parte do capital se renova depressa (as lavouras), parte devagar (o solo) e parte nada, em escalas de tempo humanas (combustíveis fósseis, minerais).</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "Capital natural e renda natural",
  },
  {
    kicker: "1.3 · IB ESS", title: "Três pilares e os ODS", sub: "ambiental, social e econômico",
    body: `
<p class="lede">A sustentabilidade tem três <b>pilares</b>, e os três precisam se manter de pé:</p>
<ul>
${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
</ul>
<p>Um projeto que dá dinheiro mas destrói uma área úmida, ou que protege uma floresta expulsando as pessoas que vivem nela, não é sustentável. Na figura, quando o pilar ambiental enfraquece, o telhado inteiro tomba.</p>
<p>Os <b>Objetivos de Desenvolvimento Sustentável</b> (ODS) da ONU são ${M.SDGS.length} objetivos com 169 metas, acordados por todos os Estados-membros em 2015 para o ano de 2030. Eles unem os pilares: acabar com a pobreza e a fome (objetivos 1 e 2), saúde e educação, água limpa (6), energia limpa (7), cidades sustentáveis (11), consumo responsável (12), ação climática (13), vida na água (14) e na terra (15).</p>
<p>Os objetivos são úteis para definir metas comuns e medir o progresso. Os críticos observam que alguns entram em conflito (crescimento, objetivo 8, contra ação climática, objetivo 13), que não são obrigatórios e que o progresso em 2025 estava bem atrasado na maioria das metas.</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "Três pilares e dezessete objetivos",
  },
  {
    kicker: "1.3 · IB ESS", title: "Pegada e biocapacidade", sub: "o que usamos em relação ao que se renova",
    body: `
<p class="lede">A <b>pegada ecológica</b> é a área de terra e água biologicamente produtivas necessária para fornecer os recursos que uma população usa e absorver os seus resíduos, em <b>hectares globais</b> (gha): hectares de produtividade média mundial. A <b>biocapacidade</b> é a área realmente disponível para fornecê-los.</p>
<p>Se a pegada é maior que a biocapacidade, a população tem um <b>déficit ecológico</b>: importa recursos, ou esgota o seu capital natural, ou lança dióxido de carbono na atmosfera.</p>
<p><b>A figura</b> (um país hipotético de ${La.pop} milhões). A pegada por pessoa é ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}: ${f(La.per, 1)} gha no total. A biocapacidade é de ${f(La.bio, 1)} gha por pessoa.</p>
<div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
<p>Para o país inteiro, ${f(La.deficit, 1)} × ${La.pop} milhões = ${k(La.total)} milhões de gha. A biocapacidade do mundo é de cerca de ${W.bio} gha por pessoa, então, se todos vivessem assim, precisaríamos de ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} Terras. A humanidade como um todo usa cerca de ${W.per} gha por pessoa: ${f(W.earths, 1)} Terras (Global Footprint Network).</p>
<p>A pegada de carbono, a floresta que seria necessária para absorver o nosso CO<sub>2</sub>, é a maior parte para a maioria dos países ricos. As pegadas são fáceis de entender, mas deixam de fora alguns impactos (poluição tóxica, uso de água) e repousam em muitas estimativas.</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "Pegada em relação à biocapacidade",
  },
  {
    kicker: "1.3 · IB ESS", title: "Limites planetários", sub: "um espaço operacional seguro para a humanidade",
    body: `
<p class="lede">O modelo dos <b>limites planetários</b> (Rockström e outros, 2009, atualizado por Richardson e outros, 2023) nomeia nove processos do sistema Terra e, para cada um, um limite além do qual o risco de mudanças grandes, bruscas ou irreversíveis aumenta muito.</p>
<p>Dentro dos limites fica um <b>espaço operacional seguro</b>: a Terra como foi durante o Holoceno, os 10,000 anos estáveis em que se desenvolveram a agricultura e as cidades.</p>
<p>Os nove: ${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}.</p>
<p>A avaliação de 2023 encontrou ${M.CROSSED} dos nove ultrapassados (vermelhos na figura): mudança climática, integridade da biosfera, mudança no uso da terra, mudança da água doce, fluxos biogeoquímicos de nitrogênio e fósforo e novas entidades (substâncias químicas sintéticas e plásticos). A acidificação dos oceanos estava perto do seu limite, e uma atualização de 2025 a julgou também ultrapassada. A camada de ozônio está se recuperando dentro do seu limite graças ao Protocolo de Montreal.</p>
<p><b>Pontos fortes:</b> ele define limites globais, baseados na ciência, e mostra como os processos interagem. <b>Limitações:</b> alguns limites são difíceis de medir, são médias globais que escondem danos regionais e nada dizem sobre quão justamente o espaço seguro é dividido, o que a próxima página acrescenta.</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "Nove limites planetários",
  },
  {
    kicker: "1.3 · IB ESS", title: "Economia da rosquinha", sub: "um espaço seguro e justo",
    body: `
<p class="lede">A <b>economia da rosquinha</b> (doughnut economics, Kate Raworth, 2017) desenha o objetivo de uma economia como um anel. A borda interna é uma <b>base social</b>: ${M.SOCIAL.length} itens essenciais que ninguém deveria deixar de ter. A borda externa é um <b>teto ecológico</b>: os ${M.ECOLOGICAL.length} limites planetários.</p>
<p>Entre eles fica o <b>espaço seguro e justo para a humanidade</b>. Ficar dentro da base é uma <b>carência</b> (azul na figura): pessoas sem alimento, água, energia, educação ou voz política suficientes. Passar do teto é um <b>excesso</b> (vermelho): mudança climática, perda de biodiversidade, excesso de nitrogênio e fósforo.</p>
<p>Hoje a humanidade está nos dois ao mesmo tempo: bilhões em falta das necessidades básicas, e vários limites já ultrapassados. O modelo pede uma economia <b>regenerativa</b> (que trabalhe com os ciclos naturais, como faz uma economia circular) e <b>distributiva</b> (que divida o valor de forma justa), em vez de uma que precise de crescimento sem fim.</p>
<p>Cidades, incluindo Amsterdã em 2020, usaram a rosquinha para definir políticas locais. Os críticos dizem que ela descreve um objetivo sem um plano completo para alcançá-lo e que algumas dimensões são difíceis de medir.</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "O espaço seguro e justo",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["no espectro", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}: ${x.energy ? 'energy' : "sem energia"} e ${x.matter ? 'matter' : "sem matéria"} ultrapassam o limite.`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "Os sistemas de valores ambientais ficam ao longo de um espectro, do ecocêntrico ao tecnocêntrico.", facts: () => M.BANDS.map(([n, a, b]) => [n, `${r0(a * 100)}–${r0(b * 100)}% do caminho`]) },
  ...EV,
  pointer: { text: "O EVS de uma pessoa, moldado pela cultura, pela religião, pela educação, pela mídia e pela experiência. Ele pode mudar ao longo de uma vida.", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `${r0(p * 100)}% em direção ao tecnocêntrico`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "O lago: um reservatório de água.", facts: s => [["guardados agora", `${k(M.storeAt(M.U(s, 'flows')))} mil m³`], ["tempo de residência", `${f(L.residence, 0)} days`]] },
  river: { text: "O rio: uma transferência. A água entra no lago sem mudar de estado.", facts: () => [['flow', `${L.river} mil m³ por dia`]] },
  outflow: { text: "O riacho de saída: uma transferência para fora.", facts: () => [['flow', `${L.outflow} mil m³ por dia`]] },
  rain: { text: "Chuva: uma entrada que sobe e desce com as estações.", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} mil m³ por dia`], ['mean', `${L.rain}`]] },
  evap: { text: "Evaporação: uma transformação. A água líquida vira vapor, levando energia consigo.", facts: () => [['flow', `${L.evap} mil m³ por dia`]] },
  bowl: { text: "Retroalimentação negativa: cada volta pelo ciclo inverte e reduz a mudança.", facts: s => [["ganho do laço", `${Lo.neg}`], ["variação agora", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "Retroalimentação positiva: cada volta pelo ciclo soma à mudança.", facts: s => [["ganho do laço", `${Lo.pos}`], ["variação agora", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "A paisagem de estabilidade. Cada vale é um estado estável; a carga de nutrientes inclina o terreno.", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "O estado do lago: ele repousa no fundo do vale em que estiver.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "O lago: límpido, com plantas enraizadas, ou turvo, com algas.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "A carga de nutrientes, com os dois pontos de virada.", facts: () => [["vira turvo", `above ${r0(P.up)}`], ["volta a ficar claro", `below ${r0(P.down)}`]] },
  deermodel: { text: "O modelo logístico: crescimento rápido quando são poucos, desacelerando em direção à capacidade de suporte.", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "As contagens anuais. Elas se espalham em torno do modelo, como fazem os dados reais.", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "O mesmo sistema como um diagrama: um reservatório, uma entrada, uma saída.", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "Colheita igual à renda natural: o capital fica intacto.", facts: () => [['harvest', `${Fo.low} m³ por ano`], ['income', `${k(Fo.income)} m³ por ano`]] },
  over: { text: "Colheita acima da renda: o próprio capital é gasto.", facts: s => [['harvest', `${Fo.high} m³ por ano`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `O pilar ambiental: ${M.PILLARS[0][1]}.`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `O pilar social: ${M.PILLARS[1][1]}.`, facts: () => [] },
  pecon: { text: `O pilar econômico: ${M.PILLARS[2][1]}.`, facts: () => [] },
  roof: { text: "A sustentabilidade se apoia nos três pilares.", facts: () => [] },
  sdgs: { text: "Os 17 Objetivos de Desenvolvimento Sustentável, acordados em 2015 para 2030.", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "A pegada ecológica por pessoa, por componente.", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "Biocapacidade por pessoa: o que a terra e a água do país conseguem renovar.", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "Quantas Terras todos precisariam com esta pegada.", facts: () => [["este país", f(La.earths, 2)], ["o mundo hoje", f(W.earths, 1)]] },
  bounds: { text: "Nove limites planetários, desenhados de forma esquemática; os vermelhos foram ultrapassados.", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "O espaço operacional seguro: dentro de todos os limites.", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "O espaço seguro e justo: entre a base social e o teto ecológico.", facts: () => [] },
  foundation: { text: "A base social: os itens essenciais de que todos precisam.", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "O teto ecológico: os limites planetários.", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "Déficit: necessidades não atendidas para todos.", facts: () => [['examples', "alimento, água, energia, voz política"]] },
  overshoot: { text: "Ultrapassagem: limites já cruzados.", facts: () => [['examples', "mudança climática, perda de biodiversidade, nitrogênio e fósforo"]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Leis, economia e ética", sub: "três lentes sobre problemas ambientais",
    body: `
<p class="lede">A ciência pode dizer o que está acontecendo com o meio ambiente. Decidir o que fazer a respeito exige mais três lentes: o <b>direito</b>, que define regras e as faz cumprir; a <b>economia</b>, que explica por que os mercados usam a natureza em excesso e como os preços podem corrigir isso; e a <b>ética</b>, que pergunta o que devemos à natureza, uns aos outros e às pessoas que ainda não nasceram.</p>
<p>A figura mostra uma ferramenta de cada uma: um único preço do carbono, definido por um imposto ou por um mercado de permissões, que faz duas empresas com custos diferentes reduzirem ${Fm.cut} mil toneladas de dióxido de carbono entre elas pelo menor custo total.</p>
<p>O HL.a trata do direito ambiental, dos tratados às regras locais e às ONGs que as vigiam; o HL.b, da economia ambiental: externalidades, os bens comuns, o preço do carbono, a valoração da natureza e o desconto; o HL.c, da ética ambiental: tipos de valor, referenciais éticos, justiça e gerações futuras.</p>
<p>Este capítulo foi escrito para as lentes do nível superior (HL) do IB Environmental Systems and Societies (Sistemas Ambientais e Sociedades).</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "Um preço do carbono, duas empresas",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Acordos internacionais", sub: "tratados entre Estados",
    body: `
<p class="lede">A poluição e a vida silvestre cruzam fronteiras, então muitos problemas ambientais exigem o <b>direito internacional</b>: tratados (convenções, protocolos, acordos) que os Estados assinam e depois <b>ratificam</b>, obrigando-se a cumpri-los. Não há um governo mundial para fazer um tratado valer; ele funciona por meio de relatórios, pressão entre pares, medidas comerciais e os tribunais de cada Estado.</p>
<ul>
<li>A <b>${cites.name}</b> (${cites.year}) controla ${cites.what}. O Apêndice I proíbe o comércio comercial dos mais ameaçados (tigres, a maioria dos rinocerontes); o Apêndice II exige licenças. Mais de 180 partes e mais de 40,000 espécies listadas.</li>
<li>O <b>${montreal.name}</b> (${montreal.year}) ${montreal.what}. Foi o primeiro tratado ratificado por todos os Estados-membros da ONU, o uso de substâncias que destroem o ozônio caiu cerca de 99% (curva azul, desenhada de forma esquemática) e espera-se que a camada de ozônio se recupere entre cerca de 2040 e 2066 (a Antártida por último). A sua Emenda de Kigali, de 2016, reduz gradualmente os HFCs, que são gases de efeito estufa potentes.</li>
<li>O <b>${paris.name}</b> (${paris.year}) ${paris.what}: as <b>contribuições nacionalmente determinadas</b> (NDCs), atualizadas a cada cinco anos e verificadas em um balanço global. Ele não fixa cortes de emissões obrigatórios, e as metas atuais não bastam para alcançar o objetivo de 1.5 °C.</li>
</ul>
<p><b>Por que Montreal funcionou melhor do que os tratados do clima:</b> havia substitutos para os CFCs, poucas empresas os produziam, o dano (câncer de pele, o buraco na camada de ozônio) era claro, e ele incluía restrições comerciais e um fundo para ajudar os países em desenvolvimento. Reduzir o dióxido de carbono atinge todas as partes de todas as economias.</p>`,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "Três tratados e a queda das substâncias que destroem o ozônio",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Leis nacionais e locais", sub: "ONGs e fiscalização",
    body: `
<p class="lede">Os tratados passam a valer por meio da <b>lei nacional</b>: leis do parlamento ou do congresso e regulamentos de órgãos como a Agência de Proteção Ambiental dos EUA (EPA). A <b>lei local</b> as aplica no terreno: zoneamento, códigos de obras, licenças para os despejos de uma fábrica.</p>
<p>Instrumentos legais comuns: limites de emissões e licenças, estudos de impacto ambiental antes de novos projetos, áreas protegidas, proibições (do DDT, do chumbo na gasolina) e a responsabilização, que obriga os poluidores a pagar pelos danos. Alguns países deram direitos legais à própria natureza: o Equador, em sua constituição de 2008, e o rio Whanganui, na Nova Zelândia, pessoa jurídica desde 2017.</p>
<p>As <b>ONGs</b> (organizações não governamentais como o WWF, o Greenpeace e grupos locais de rios) monitoram, publicam evidências, fazem lobby, conduzem campanhas e levam governos e empresas aos tribunais. Elas não são eleitas e não podem fazer leis, mas muitas vezes trazem problemas à luz.</p>
<p>A <b>fiscalização</b> decide se a lei funciona. Uma empresa que pesa se vai quebrar uma regra compara o seu ganho com a <b>multa esperada</b>, a chance de ser pega vezes a multa.</p>
<p><b>A figura</b> (hipotética). Despejar o resíduo poupa $${k(D.gain)} a uma fábrica; as inspeções pegam ${D.p * 100}% das violações. Para dissuadir, a multa esperada precisa superar o ganho:</p>
<div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
<p>É preciso uma multa de $${k(D.fmin)}, quatro vezes o ganho; dobrar as inspeções a reduziria à metade. Penalidades fracas, poucos fiscais e corrupção, tudo isso faz a poluição compensar.</p>`,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "Uma lei, uma ONG e um fiscal",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Externalidades e falha de mercado", sub: "custos que recaem sobre outros",
    body: `
<p class="lede">Uma <b>externalidade</b> é um custo (ou benefício) de uma atividade que recai sobre pessoas de fora do negócio. A fumaça de uma fábrica prejudica vizinhos que não fizeram nem compraram o seu produto. Como a empresa não paga esse custo, ela produz demais: é uma <b>falha de mercado</b>.</p>
<p><b>A figura</b> (hipotética, Q em milhares de unidades). A demanda é P = ${K.a} − Q; o custo privado da empresa é P = ${K.c} + Q; cada unidade também causa $${K.e} de dano de poluição, então o custo social é P = ${K.c + K.e} + Q.</p>
<ul>
<li>O mercado iguala a demanda ao custo privado: Q = ${K.q}, com P = $${K.p}.</li>
<li>A sociedade fica melhor onde a demanda encontra o custo social: Q = ${K.qs}, com P = $${K.ps}.</li>
<li>As ${K.q - K.qs} mil unidades extras custam à sociedade mais do que valem; o triângulo sombreado é a <b>perda de bem-estar</b>: ½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} mil.</li>
</ul>
<p>Um <b>imposto pigouviano</b> igual ao dano, $${K.e} por unidade, eleva a linha de custo da empresa até a linha do custo social, e o próprio mercado passa para Q = ${K.qs}: o <b>poluidor paga</b>. A regulação (um limite de produção ou de emissões) e os subsídios a métodos mais limpos são as alternativas.</p>
<p>Outras falhas de mercado: bens públicos (o ar limpo, de que ninguém pode ser excluído), mercados ausentes (ninguém vende um clima estável) e falhas de informação (compradores que não enxergam o custo ambiental de um produto).</p>`,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "Um mercado poluidor",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "A tragédia dos comuns", sub: "acesso livre e suas soluções",
    body: `
<p class="lede">Um <b>recurso de uso comum</b>, como uma pesca oceânica, é compartilhado: ninguém pode ser facilmente excluído, e o que um usuário toma, os outros não podem tomar. Com <b>acesso aberto</b>, cada usuário fica com todo o benefício de pescar mais, mas arca só com uma parte do custo de um estoque menor, então o recurso é usado em excesso (Garrett Hardin, 1968).</p>
<p><b>A figura</b> (uma pesca hipotética, em $ mil por ano). Com <i>E</i> barcos, a frota ganha ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>: mais barcos pescam mais no começo, e depois esgotam o estoque. Cada barco custa $${Fi.c} mil por ano.</p>
<ul>
<li>A captura é maior, o <b>rendimento máximo sustentável</b>, com ${Fi.msy} barcos.</li>
<li>O lucro da pesca como um todo é maior com ${Fi.best} barcos, onde a receita extra de mais um barco é igual ao seu custo: uma renda de $${Fi.rent} mil por ano.</li>
<li>Com acesso aberto, os barcos continuam entrando enquanto restar algum lucro, até que a receita se iguala ao custo com ${Fi.open} barcos: o lucro acaba e o estoque é pescado abaixo do seu nível mais produtivo.</li>
</ul>
<p><b>Remédios:</b> limites do governo (licenças, cotas, períodos de defeso), <b>cotas individuais transferíveis</b> que dão a cada pescador uma parte de uma captura fixa, propriedade privada ou comunitária e, como mostrou Elinor Ostrom, comunidades que definem e fiscalizam as suas próprias regras, com limites claros, monitoramento e sanções graduais.</p>`,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "Uma pesca de acesso livre",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Taxa de carbono e mercado de emissões", sub: "duas maneiras de dar preço ao carbono",
    body: `
<p class="lede">O dióxido de carbono é a maior externalidade de todas. Pôr um <b>preço no carbono</b> faz os emissores pagarem parte do seu custo e deixa cada um decidir quanto vai reduzir.</p>
<p>Um <b>imposto sobre o carbono</b> define o preço; a quantidade reduzida decorre dele. O <b>sistema de limite e comércio</b> (cap-and-trade) define a quantidade (um teto para as emissões totais, dividido em permissões que as empresas podem comprar e vender); o preço decorre da negociação. O Sistema de Comércio de Emissões da UE, desde 2005, é o maior sistema de limite e comércio.</p>
<p><b>A figura</b> (hipotética). O custo da empresa A para reduzir mais uma tonelada sobe $${Fm.sa} a cada mil toneladas reduzidas; o da empresa B, $${Fm.sb}. Juntas, elas precisam reduzir ${Fm.cut} mil toneladas. Diante de um preço <i>p</i>, cada uma reduz até que a próxima tonelada custasse mais que <i>p</i>:</p>
<div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
<p>A empresa A reduz ${Fm.qa} e a empresa B ${Fm.qb} mil toneladas, a um custo total de ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} mil. Mandar cada uma reduzir ${Fm.cut / 2} custaria $${k(Fm.even)} mil: o preço poupa dinheiro ao deixar a empresa de custo menor reduzir mais. Um imposto de $${Fm.tax}, ou um teto cujas permissões são negociadas a $${Fm.tax}, dá o mesmo resultado.</p>
<p><b>Imposto:</b> um preço certo, simples, que gera receita; mas a quantidade reduzida é incerta. <b>Limite e comércio:</b> uma quantidade certa; mas o preço pode oscilar, e permissões gratuitas generosas ou compensações o enfraquecem. Qualquer um dos dois pode ser injusto com as famílias mais pobres, a menos que a receita seja devolvida, e ambos correm o risco do <b>vazamento de carbono</b> para países sem preço.</p>`,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "Um preço do carbono, duas empresas",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Valorando serviços ecossistêmicos", sub: "valor econômico total",
    body: `
<p class="lede">Os serviços da natureza são gratuitos, então os mercados os tratam como se não valessem nada e as decisões os ignoram. <b>Valorá-los</b>, em dinheiro, permite pesá-los contra os ganhos do desenvolvimento.</p>
<p>O <b>valor econômico total</b> soma:</p>
<ul>
${M.TEV.map(t => `<li><b>${t.name}</b> (${t.eg}): $${t.v} milhões por ano aqui, por ${t.how}.</li>`).join('')}
</ul>
<p>Os três primeiros são <b>valores de uso</b>; os valores de existência e de legado são <b>valores de não uso</b> (vermelho), mantidos por pessoas que talvez nunca visitem o lugar.</p>
<p><b>Métodos.</b> Preços de mercado para os bens vendidos; <b>custo de reposição</b> (quanto custaria uma estação de tratamento para limpar a água que o brejo limpa); <b>custo de viagem</b> (o que os visitantes gastam para chegar lá); <b>valoração contingente</b>, uma pesquisa de <b>disposição a pagar</b>. A pesquisa da figura encontrou uma média de $${W.mean} por família por ano entre ${W.households} milhões de famílias: $${W.total} milhões, os valores de não uso. No total, $${M.TEV.total} milhões por ano (hipotético).</p>
<p><b>Limites.</b> As pesquisas dependem de como as perguntas são feitas e da renda das pessoas; alguns valores (a existência de uma espécie, lugares sagrados) talvez não caibam em dinheiro; e um preço pode sugerir que a natureza pode ser destruída por quem estiver disposto a pagar.</p>`,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "O valor econômico total de uma área úmida",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Análise custo–benefício", sub: "e o desconto do futuro",
    body: `
<p class="lede">A <b>análise de custo-benefício</b> (ACB) lista em dinheiro todos os custos e benefícios de um projeto e o aprova se os benefícios superarem os custos. Como os benefícios muitas vezes vêm depois, eles são <b>descontados</b>: um dólar daqui a <i>t</i> anos vale hoje 1/(1 + <i>r</i>)<sup><i>t</i></sup>, com uma taxa de desconto <i>r</i>.</p>
<p><b>A figura</b> (hipotética). Restaurar uma área úmida custa $${C.cost} milhões agora e dá $${C.b * 1000} mil de proteção contra enchentes por ano durante ${C.n} anos. Cada barra azul é o benefício de um ano em dinheiro de hoje; a soma delas é o valor presente dos benefícios.</p>
<div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
<p>Com ${pct(C.lo)}, o VPL é de $${f(C.at3, 2)} milhões: restaure. Com ${pct(C.hi)}, é de −$${f(-C.at7, 2)} milhões: rejeite. A resposta se inverte em ${pct(C.irr)}. A escolha da taxa de desconto pode decidir o projeto.</p>
<p>Em prazos longos, o efeito é enorme: US$ 1 daqui a 50 anos vale ${f(C.far, 2)} hoje a ${pct(C.lo)}. Taxas altas fazem danos distantes, como os do clima ou o esgotamento de um aquífero, parecerem quase gratuitos.</p>
<p><b>Limites da ACB:</b> ela exige valores em dinheiro para tudo (a página anterior), soma ganhos e perdas sem perguntar quem ganha e quem perde e pode esconder perdas irreversíveis, como uma extinção, dentro de um total positivo.</p>`,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "Benefícios descontados ano a ano",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Valor intrínseco e instrumental", sub: "quanto vale a natureza, e para quem?",
    body: `
<p class="lede">Algo tem <b>valor instrumental</b> se é valioso como meio para um fim: uma floresta pela sua madeira, a água limpa, o armazenamento de carbono ou o turismo. Algo tem <b>valor intrínseco</b> se é valioso em si mesmo, seja ou não útil a alguém.</p>
<p>As visões antropocêntricas dão à natureza principalmente valor instrumental; a valoração econômica das páginas anteriores o mede. As visões ecocêntricas sustentam que as espécies e os ecossistemas têm valor intrínseco: a <b>ética da terra</b> (land ethic) de Aldo Leopold (1949) chamava uma coisa de certa “quando tende a preservar a integridade, a estabilidade e a beleza da comunidade biótica.”</p>
<p>A diferença importa na prática. Se uma área úmida é valorada só de modo instrumental, ela pode ser drenada quando um shopping vale mais. Se tem valor intrínseco, algumas perdas são erradas, seja qual for o lucro. As leis dos <b>direitos da natureza</b> das páginas anteriores, e muitas visões de mundo indígenas que veem as pessoas como parte da natureza, e não como suas donas, se apoiam no valor intrínseco.</p>
<p>Na figura, a balança oscila: qual lado pesa mais não é um fato a medir, mas depende do sistema de valores de quem faz a pesagem.</p>`,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "Valor instrumental e intrínseco",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Referenciais éticos", sub: "ética utilitarista, dos direitos e das virtudes",
    body: `
<p class="lede">A ética oferece diferentes maneiras de julgar a mesma decisão. A figura examina uma proposta de represa por três delas.</p>
<ul>
<li><b>Utilitarista</b> (consequências): escolha o que dá o maior bem total. A represa dá a ${k(Da.gainers)} pessoas um ganho de ${Da.gain} unidades cada uma e custa a ${k(Da.losers)} aldeões ${Da.loss} cada um: um saldo de ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}. Construa.</li>
<li><b>Baseada em direitos</b> (deveres): alguns atos são errados, seja qual for o total. Inundar as casas das pessoas sem o seu consentimento viola os seus direitos; o ganho dos outros não o justifica. Não como planejado.</li>
<li><b>Ética das virtudes</b> (caráter): pergunte o que faria uma pessoa justa, atenciosa e prudente. Talvez construí-la só com o acordo dos aldeões, uma compensação justa e um reservatório menor. Depende.</li>
</ul>
<p>Cada uma tem fraquezas. O utilitarismo pode sacrificar uma minoria pela maioria e exige tudo medido em uma só escala; os direitos podem entrar em conflito (o direito à água e à energia contra o direito à moradia); a ética das virtudes dá respostas menos precisas. A maioria das decisões reais recorre às três.</p>
<p>Os referenciais podem ser ampliados para incluir animais, espécies e ecossistemas como seres cujo bem-estar, direitos ou florescimento contam.</p>`,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "Uma barragem, três lentes",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Justiça ambiental", sub: "quem arca com o ônus",
    body: `
<p class="lede">A <b>justiça ambiental</b> é a partilha justa dos benefícios e dos ônus ambientais, e a participação justa nas decisões que os causam, sem distinção de raça, renda ou nacionalidade.</p>
<p>Os ônus raramente são divididos de forma justa. Aterros, incineradores e fábricas poluentes são construídos com mais frequência perto de comunidades pobres e de minorias, como os protestos em Warren County, na Carolina do Norte (1982), deixaram claro; o “Cancer Alley” (Beco do Câncer) das indústrias petroquímicas da Louisiana é outro exemplo. No mundo, o lixo eletrônico e o lixo plástico são enviados a países mais pobres.</p>
<p><b>A figura</b> (esquemática, segundo a Oxfam, 2015). O décimo mais rico da população mundial causa cerca de ${M.RICH_TENTH}% das emissões do consumo; a metade mais pobre, cerca de ${M.POOR_HALF}%. No entanto, os mais pobres são os mais expostos ao dano: perda de colheitas, enchentes, calor e elevação dos mares, com o menor dinheiro para se adaptar.</p>
<p>A <b>justiça climática</b> decorre disso: o princípio das <b>responsabilidades comuns, porém diferenciadas</b> nos tratados do clima; o acordo de 2022 para criar um fundo de perdas e danos em países vulneráveis; e o pedido de uma transição justa para os trabalhadores das indústrias de combustíveis fósseis.</p>`,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "Quem emite",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Equidade entre gerações", sub: "o que devemos ao futuro",
    body: `
<p class="lede">A <b>equidade intergeracional</b> é a justiça entre as gerações: as pessoas de agora não devem deixar um planeta mais pobre para as que vêm depois. É o coração da definição de Brundtland de desenvolvimento sustentável.</p>
<p>As pessoas do futuro não podem votar, comprar nem protestar. Os seus interesses só entram nas decisões de hoje por meio de leis, instituições e da taxa de desconto. Alguns países lhes deram voz: o Comissário das Gerações Futuras do País de Gales (2015) e tribunais que decidiram que as políticas climáticas fracas dos governos violam os direitos dos jovens.</p>
<p><b>A figura.</b> Um dano de $${k(Fu.damage)} bilhões daqui a um século vale hoje:</p>
<div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
<p>A ${pct(Fu.stern)}, a taxa que o Relatório Stern (2006) usou, ele conta como $${r0(Fu.atStern)} bilhões; a ${pct(Fu.nordhaus)}, próxima da taxa de mercado de William Nordhaus, só $${f(Fu.atNord, 1)} bilhões: vinte vezes menos. Uma escolha de número decide quanto esforço as pessoas de hoje devem fazer.</p>
<p>A taxa se divide em duas partes (a <b>regra de Ramsey</b>): <i>r</i> = δ + η<i>g</i>. As pessoas do futuro provavelmente serão mais ricas (crescimento <i>g</i>), o que é uma razão justa para descontar. Mas δ, a <b>preferência temporal pura</b>, valoriza menos as pessoas só porque vivem mais tarde. Stern fixou δ em ${pct(R.delta)}, argumentando que a data de nascimento de uma pessoa não faz a sua vida valer menos; com η = ${R.eta} e crescimento de ${pct(R.g)}, <i>r</i> = ${pct(R.r)}.</p>`,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "Os danos de um século, descontados para hoje",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "Uso mundial de substâncias que destroem o ozônio, como um índice (1987 = 100), desenhado de forma esquemática.", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "Leis internacionais, nacionais e locais.", facts: () => [] },
  factory: { text: "Uma fábrica decidindo se vai obedecer às regras.", facts: () => [["ganho com o despejo", `$${k(D.gain)}`]] },
  ngo: { text: "Uma ONG: ela monitora, publica, faz lobby e processa, mas não pode fazer leis.", facts: () => [] },
  inspector: { text: "Fiscalização: inspeções, coleta de amostras e multas.", facts: () => [["chance de ser pego", `${D.p * 100}%`]] },
  deter: { text: "Dissuasão: a multa esperada contra o ganho.", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["multa esperada", `$${k(D.p * F)}`], ["desestimula se a multa for maior que", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "Demanda: o que os compradores pagam por cada unidade extra.", facts: () => [['market', `Q = ${K.q}, P = $${K.p}`]] },
  mpc: { text: "O custo privado da empresa por cada unidade extra.", facts: () => [] },
  msc: { text: "Custo social: o custo privado mais o dano causado a outros.", facts: () => [["dano por unidade", `$${K.e}`], ['optimum', `Q = ${K.qs}, P = $${K.ps}`]] },
  dwl: { text: "A perda de bem-estar com a superprodução.", facts: () => [['loss', `$${K.dwl} mil`]] },
  ptax: { text: "Um imposto pigouviano, subindo até o dano por unidade.", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "A receita total da frota com a captura.", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} mil`], ["rendimento máximo sustentável", `${Fi.msy} boats`]] },
  cost: { text: "O custo total da frota.", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} mil`]] },
  fleet: { text: "A frota em acesso livre.", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} mil`]]; } },
  firmA: { text: "Empresa A: limpeza barata.", facts: s => [["reduz a este preço", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "Empresa B: limpeza mais cara.", facts: s => [["reduz a este preço", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "O preço do carbono: um imposto, ou um preço de permissão.", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `US$${r0(p)} por tonelada`], ["corte total", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "Uma área úmida e seus serviços.", facts: () => [["valor total", `$${M.TEV.total} milhões por ano`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `$${t.v} milhões por ano`], ['method', t.how]] }])),
  benefits: { text: "O benefício de cada ano, em dinheiro de hoje.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["taxa de desconto", pct(r)], ["benefício do ano 30 hoje", `$${r0(1000 * M.pv(C.b, r, 30))} mil`]]; } },
  upfront: { text: "O custo, pago agora.", facts: () => [['cost', `US$${C.cost} milhões`]] },
  pvsum: { text: "O valor presente de todos os benefícios.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["taxa de desconto", pct(r)], ['NPV', `US$${f(M.npv(r), 2)} milhões`]]; } },
  // HL.c
  balance: { text: "Pesando tipos de valor.", facts: () => [] },
  instrumental: { text: "Valor instrumental: útil para as pessoas.", facts: () => M.INSTR.map(([n]) => [n, "um uso"]) },
  intrinsic: { text: "Valor intrínseco: valioso em si mesmo.", facts: () => [] },
  dam: { text: "A barragem proposta.", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "construí-la" : fr.verdict === false ? "não como planejada" : "depende"]] }])),
  poorhalf: { text: "A metade mais pobre da população mundial.", facts: () => [["parcela das emissões", `cerca de ${M.POOR_HALF}%`]] },
  middle: { text: "Os quatro décimos do meio.", facts: () => [["parcela das emissões", `cerca de ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "O décimo mais rico.", facts: () => [["parcela das emissões", `cerca de ${M.RICH_TENTH}%`]] },
  generations: { text: "Cinco gerações ao longo de um século.", facts: () => [] },
  damage: { text: "O dano daqui a um século, em dinheiro do próprio ano.", facts: () => [['damage', `US$${k(Fu.damage)} bilhões`]] },
  pvnow: { text: "O valor presente dos danos.", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["vale hoje", `US$${k(M.pv(Fu.damage, r, Fu.years))} bilhões`]]; } },
};

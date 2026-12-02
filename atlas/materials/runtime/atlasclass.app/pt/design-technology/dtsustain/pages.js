// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Design sustentável", sub: "responsabilidade, economia circular e ciclos de vida",
    body: `
<p class="lede">Todo produto tem uma vida: os seus materiais são extraídos ou cultivados, ele é fabricado, transportado, usado e, por fim, jogado fora, reutilizado ou reciclado. A maior parte do que acontece em cada etapa já está definida na prancheta de desenho.</p>
<p>Este capítulo começa pela <b>responsabilidade do designer</b>: com os usuários, com as pessoas que fazem o produto e com o planeta, incluindo quanto tempo um produto deve durar e se pode ser consertado. Depois vêm as estratégias do <b>design sustentável</b> e da <b>economia circular</b>, que buscam manter produtos e materiais em uso em vez de no aterro.</p>
<p>Por fim, as ferramentas para julgar um projeto: a <b>análise de produto</b> segundo critérios, com usuários reais, e, no HL, a <b>avaliação do ciclo de vida</b>, que soma os impactos de um produto do berço ao túmulo. Um produto percorre essas páginas: uma garrafa de bebida.</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "O ciclo de vida de uma garrafa",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "A responsabilidade do designer", sub: "ética e obsolescência programada",
    body: `
<p class="lede">As decisões de um designer vão muito além do produto: chegam às pessoas que o usam, às pessoas que o fazem e ao meio ambiente de que ele é feito e onde termina.</p>
<p>O <b>design ético</b> significa produtos que são seguros e honestos sobre o que fazem; que incluem pessoas de diferentes habilidades, idades e culturas; que são feitos sem explorar trabalhadores; e que respeitam a privacidade e os dados dos usuários. Os designers também escolhem se vão projetar ou não: alguns briefings devem ser questionados.</p>
<p>A <b>obsolescência programada</b> é projetar um produto para ter uma vida útil limitada, de modo que seja substituído mais cedo. Ela tem várias formas:</p>
${tbl(['kind', "como encerra a vida de um produto"], [["<b>funcional</b>", "peças que se desgastam cedo, baterias que não podem ser trocadas"], ["<b>tecnológica</b>", "atualizações de software que deixam de vir, novos padrões que os produtos antigos não atendem"], ["<b>percebida</b> (de estilo)", "a moda e o marketing fazem um produto que funciona parecer ultrapassado"]])}
<p>Ela vende mais produtos, mas cada um carrega o impacto de ser fabricado. Na figura, em ${O.years} anos, um celular projetado para durar ${O.short} anos é comprado ${O.nShort} vezes e um projetado para durar ${O.long} anos, ${O.nLong} vezes. A cerca de ${O.co2} kg de CO₂e para fazer cada um (hipotético), isso dá ${O.cShort} kg contra ${O.cLong} kg: metade das emissões da fabricação de celulares, para o mesmo uso.</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "Dois celulares ao longo de dez anos",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "O direito ao reparo", sub: "produtos projetados para serem consertados",
    body: `
<p class="lede">O <b>direito ao reparo</b> é a ideia de que os donos, e reparadores independentes, devem poder consertar os produtos que compram, com acesso a peças, ferramentas e informações.</p>
<p>Leis da UE e de vários estados dos EUA agora exigem que alguns fabricantes forneçam peças de reposição e manuais de reparo por vários anos. A França exige, desde 2021, que muitos produtos eletrônicos exibam um <b>índice de reparabilidade</b> de 10, construído a partir de critérios como estes, cada um pontuado de 0 a 10:</p>
${tbl(['criterion', "celular A", "celular B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>índice</b> (a média)", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
<div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
<p>(Os celulares e as notas são hipotéticos; o índice real pondera os seus critérios e subcritérios.) Na figura, o celular A se desmonta com quatro parafusos padrão: a bateria e a tela podem ser trocadas em minutos. A tela e a bateria do celular B são coladas; abri-lo com alavanca arrisca quebrar a tela. Projetar para o reparo significa fixadores padrão em vez de adesivo, peças modulares, peças de reposição à venda e manuais publicados.</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "Um celular parafusado e um colado",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "Design para a sustentabilidade", sub: "os três pilares",
    body: `
<p class="lede">O <b>desenvolvimento sustentável</b> atende às necessidades do presente sem comprometer a capacidade das gerações futuras de atender às suas. Um produto sustentável faz isso de três maneiras ao mesmo tempo.</p>
${tbl(['pillar', "um designer pergunta"], [["<b>ambiental</b>", "Quanto material e energia ele usa? O que emite? O que acontece com ele no fim?"], ["<b>social</b>", "É seguro e justo para quem o faz, usa e descarta? Atende às necessidades deles?"], ["<b>econômica</b>", "Pode ser feito e vendido a um preço que mantenha a empresa, e os seus trabalhadores, funcionando?"]])}
<p>Um produto que satisfaz só um ou dois pilares não é sustentável: um produto barato e reciclável feito por trabalhadores explorados não passa no teste social; um produto ético e de baixo impacto que ninguém pode comprar não passa no econômico. A figura desliza os três até se juntarem; a sustentabilidade está onde eles se sobrepõem. As empresas que prestam contas dos três falam do <b>tripé da sustentabilidade</b> (triple bottom line): pessoas, planeta, lucro.</p>
<p>O <b>ecodesign</b> transforma o pilar ambiental em estratégias aplicadas em cada etapa do ciclo de vida: escolher materiais de baixo impacto, usar menos deles, tornar a produção eficiente, reduzir embalagens e transporte, diminuir a energia e os consumíveis no uso, fazer o produto durar e planejar o seu fim de vida.</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "Ambiental, social, econômico",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "Menos material, vida mais longa, menos energia", sub: "desmaterialização, durabilidade, energia no uso",
    body: `
<p class="lede">A <b>desmaterialização</b> entrega a mesma função com menos material. Uma lata de alumínio para bebidas que pesava cerca de ${f(C.m0, 1)} g no começo dos anos 1970 (cerca de ${C.then} por libra) pesa cerca de ${f(C.m1, 1)} g hoje (cerca de ${C.now} por libra): ${r0(C.cut)}% menos metal para a mesma bebida. Levada mais longe, um produto vira um serviço: música em streaming em vez de discos, um carro compartilhado em vez de próprio.</p>
<p>A <b>durabilidade</b> distribui o impacto de fazer um produto por mais anos de uso. Um produto que dura o dobro reduz à metade, por ano, o impacto de fabricá-lo.</p>
<p>Para produtos que usam energia, a etapa de <b>uso</b> muitas vezes é a que mais importa. Uma chaleira de ${K.P / 1000} kW aquece a água de ${K.t0} °C a ${K.t1} °C:</p>
<div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
<p>Ferver só o necessário economiza ${f(K.save, 3)} kWh por vez; com ${K.boils} fervuras por dia, isso dá cerca de ${r0(K.year)} kWh por ano em uma única chaleira. Na figura, a água de uma caneca ferve em ${r0(K.tCup)} s e a chaleira cheia em ${r0(K.tFull)} s. O design pode influenciar o hábito: um medidor de água bem visível, uma marca de mínimo de uma xícara, uma chaleira que só aquece o que é servido.</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "Uma chaleira cheia e o equivalente a uma caneca",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "A economia circular", sub: "linear e circular",
    body: `
<p class="lede">A maioria dos produtos segue uma <b>economia linear</b>: extrair materiais, fazer um produto, usá-lo, descartá-lo. Cada produto novo precisa de material novo, e o antigo vira lixo.</p>
<p>Uma <b>economia circular</b> elimina o lixo já no projeto. Seus três princípios, como definidos pela Fundação Ellen MacArthur, são eliminar o desperdício e a poluição, fazer circular produtos e materiais com o seu maior valor e regenerar os sistemas naturais.</p>
<p>Na figura, ${F.n} produtos são feitos um após o outro. Na linha, cada um recebe uma carga nova de material e termina no aterro: ${F.n} cargas no total. No circuito, ${r0(F.r * 100)}% de cada produto é recuperado e usado no seguinte:</p>
<div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
<p>um terço do valor linear, com ${f(F.n - F.virgin, 2)} cargas mantidas fora do aterro. A recuperação real nunca é completa: os materiais se perdem, se degradam ou se contaminam, então uma economia circular também precisa de produtos que usem menos desde o início e durem mais.</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "Linear e circular",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "O diagrama borboleta", sub: "ciclos técnicos e biológicos",
    body: `
<p class="lede">O <b>diagrama de borboleta</b> da Fundação Ellen MacArthur mapeia como os materiais fluem em uma economia circular. No meio corre a cadeia de valor, dos materiais às peças, aos produtos, aos serviços e aos usuários. Os circuitos de cada lado são as suas asas.</p>
<p>O <b>ciclo técnico</b> é para materiais que não se consomem: metais, plásticos, eletrônicos. Os seus circuitos, de dentro para fora:</p>
${tbl(['loop', "o que acontece"], [["<b>manter, consertar</b>", "o usuário mantém o produto funcionando"], ["<b>reutilizar, redistribuir</b>", "passa para outro usuário como está"], ["<b>recondicionar, refabricar</b>", "ele é restaurado, ou reconstruído com peças usadas até ficar como novo"], ["<b>reciclar</b>", "é decomposto em seus materiais"]])}
<p>O circuito mais interno preserva mais valor: consertar um produto poupa toda a energia e o trabalho que há nas suas peças, enquanto reciclar poupa só o material, ao custo de reprocessá-lo. Por isso os designers buscam o circuito mais curto possível.</p>
<p>O <b>ciclo biológico</b> é para materiais que são consumidos, como alimentos, algodão e madeira. Eles <b>passam em cascata</b> por usos de valor decrescente (madeira, depois aglomerado, depois combustível), têm bioquímicos extraídos e voltam ao solo pela compostagem ou pela digestão anaeróbia, que também produz biogás. Produtos que misturam os dois, como as misturas de algodão e poliéster, não pertencem a nenhum dos ciclos.</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "Ciclos técnicos e biológicos",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "Projeto para desmontagem", sub: "e remanufatura",
    body: `
<p class="lede">O <b>projeto para a desmontagem</b> torna um produto rápido de desmontar, para que possa ser consertado, atualizado, refabricado ou separado em materiais puros para reciclagem.</p>
<ul>
<li>menos peças e menos tipos de material;</li>
<li>parafusos e encaixes por pressão em vez de adesivo, soldas ou rebites; cabeças de fixadores padronizadas;</li>
<li>módulos que se desconectam: uma bateria em um conector, não soldada;</li>
<li>materiais marcados com o seu tipo (como os códigos de resina nos plásticos).</li>
</ul>
<p>Na figura, o projeto A se desmonta com ${D.A.screw} parafusos, ${D.A.snap} encaixes por pressão e um conector de encaixe. Com tempos por fixador de ${Fz.screw} s, ${Fz.snap} s e ${Fz.plug} s (hipotéticos), e ${Fz.glue} s para cada junta colada que precisa ser aquecida e aberta com alavanca:</p>
<div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
<p>A <b>refabricação</b> devolve um produto usado à condição de novo, com garantia: ele é desmontado, limpo, inspecionado, tem as peças gastas substituídas e é remontado. Motores e câmbios de carros, cartuchos de impressora e móveis de escritório são rotineiramente refabricados, usando uma fração do material e da energia de um novo. Só compensa se o produto se desmonta com facilidade.</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "Um produto desmontado contra o relógio",
  },
  {
    kicker: "C3.1 · IB Design Technology", title: "Análise e avaliação de produtos", sub: "critérios e testes com usuários",
    body: `
<p class="lede">A <b>análise de produto</b> julga um produto existente segundo um conjunto de critérios: para aprender com ele, compará-lo com concorrentes ou avaliar um protótipo contra a sua especificação.</p>
<p>Critérios típicos são função, ergonomia, estética, durabilidade, custo, materiais e fabricação, segurança e sustentabilidade. As evidências vêm de vários métodos: <b>testes de campo</b>, em que as pessoas usam o produto no seu ambiente real e relatam; <b>testes de desempenho</b> (testes de queda, tarefas cronometradas, medições); <b>avaliação por especialistas</b>; e <b>benchmarking</b> contra produtos concorrentes.</p>
<p>Aqui, um painel de cinco usuários deu notas de 1 a 5 a duas garrafas em seis critérios (hipotéticas). A figura mostra as médias:</p>
${tbl(['criterion', "garrafa X", "garrafa Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>geral</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
<p>X vence em função e aparência; Y em ergonomia, durabilidade e sustentabilidade, e no geral. Um gráfico radar mostra esse formato de relance. A avaliação deve dizer quão confiáveis são as evidências: cinco usuários são uma amostra pequena, talvez não representativa; as notas são subjetivas; e os critérios podem merecer pesos diferentes.</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "Duas garrafas em seis critérios",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Avaliação do ciclo de vida", sub: "do berço ao túmulo",
    body: `
<p class="lede">Uma <b>avaliação do ciclo de vida</b> (ACV) mede os impactos ambientais de um produto ao longo de toda a sua vida, para que os projetos possam ser comparados e as suas piores etapas encontradas.</p>
<p>Padronizada na ISO 14040, tem quatro fases: <b>objetivo e escopo</b> (o que é comparado e a <b>unidade funcional</b>, como uma bebida transportada); <b>análise de inventário</b> (cada entrada de material e energia e cada saída de emissões e resíduos em cada etapa); <b>avaliação de impacto</b> (o que esses fluxos causam: aquecimento global, acidificação, esgotamento de recursos); e <b>interpretação</b>.</p>
<p>As etapas são matérias-primas, fabricação, distribuição, uso e fim de vida. Um estudo que para no portão da fábrica é <b>do berço ao portão</b>; um que vai até o descarte é <b>do berço ao túmulo</b>; um em que os materiais viram um produto novo é <b>do berço ao berço</b>.</p>
<p>A figura monta o inventário de energia de uma garrafa PET descartável de ${M.PET.m * 1000} g (valores típicos aproximados), etapa por etapa:</p>
${tbl(['stage', "energia (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>total</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
<p>A matéria-prima, ${M.PET.m * 1000} g a cerca de ${M.PET.ee} MJ/kg, é ${r0(L.pet[0] / L.petEach * 100)}% do total. Então uma garrafa mais leve, ou de PET reciclado, ataca a maior etapa.</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "A energia de uma garrafa PET, etapa por etapa",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Comparando duas garrafas", sub: "uma comparação de ACV",
    body: `
<p class="lede">Uma ACV é mais útil como comparação. Aqui a unidade funcional é uma dose de uma garrafa de 500 mL, e as opções são uma garrafa PET descartável nova a cada vez, ou uma única garrafa reutilizável de aço inoxidável lavada depois de cada uso.</p>
${tbl(['stage', "PET (MJ)", "aço (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `${f(L.steel[i], 2)} por uso` : f(L.steel[i], 2)]))}
<p>A garrafa de aço (${M.STEEL.m * 1000} g a cerca de ${M.STEEL.ee} MJ/kg) começa ${f(L.steelFixed, 1)} MJ atrás, e depois acrescenta só ${L.steelUse} MJ por uso para lavar; o PET acrescenta ${f(L.petEach, 2)} MJ a cada uso. Elas se equilibram quando</p>
<div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
<p>então, a partir do ${Math.ceil(L.even)}.º uso, a garrafa de aço gastou menos energia. A resposta depende das hipóteses (valores típicos aproximados aqui): lavando à mão com água fria, ela se equilibra mais cedo; se for perdida depois de dez usos, nunca se equilibra. Uma boa ACV declara as suas hipóteses e testa quão sensível o resultado é a elas.</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "Energia em função do número de usos",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Ecoindicadores", sub: "um número para muitos impactos",
    body: `
<p class="lede">Uma ACV completa dá muitos impactos separados. Um método de <b>ecoindicadores</b> os pondera em uma única nota, para que o designer possa comparar opções com rapidez.</p>
<p>O <b>Eco-indicator 99</b>, por exemplo, modela os danos à saúde humana, aos ecossistemas e aos recursos, pondera os três e dá notas em <b>milipontos</b> (mPt) por quilograma de material, por quilowatt-hora, por tonelada-quilômetro de transporte. O designer multiplica cada quantidade pelo seu indicador e soma.</p>
<p>Com indicadores ilustrativos de ${M.EI.pet} mPt/kg para o PET e ${M.EI.steel} mPt/kg para o aço inoxidável:</p>
${tbl(['stage', "PET (mPt)", "aço (mPt)"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `${f(E.steel[i], 1)} por uso` : f(E.steel[i], 1)]).concat([["<b>para fabricar e entregar</b>", `<b>${f(E.petEach, 1)}</b> por garrafa`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
<div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
<p>A nota única põe o equilíbrio em cerca de ${r0(E.even)} usos, e não ${r0(L.even)}: a nota única conta os impactos materiais do aço mais do que a energia sozinha sugere. Os ecoindicadores são rápidos e fáceis de comparar, mas a ponderação é um juízo de valor, e um único número esconde quais impactos o determinam; servem melhor a decisões iniciais de projeto do que a afirmações finais.</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "Ecopontos conforme os usos se acumulam",
  },
];

export const PLATES = {
  ring: { text: "O ciclo de vida: cinco etapas, e de volta ao começo se a garrafa for reciclada.", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "Uma garrafa de bebida de PET percorrendo a sua vida.", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `Um celular projetado para durar ${O.short} anos.`, facts: () => [["celulares em 10 anos", `${O.nShort}`], ["CO₂e para fabricá-los", `${O.cShort} kg`]] },
  long: { text: `Um celular projetado para durar ${O.long} anos.`, facts: () => [["celulares em 10 anos", `${O.nLong}`], ["CO₂e para fabricá-los", `${O.cLong} kg`]] },
  cursor: { text: "Os anos passando.", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "Celular A: a tela, a placa, a bateria e a traseira se separam.", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "Celular B: colado; a tela mal se levanta.", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "Quatro parafusos padrão mantêm o celular A montado.", facts: () => [] },
  glue: { text: "Adesivo em volta da tela do celular B.", facts: () => [] },
  pboard: { text: "Os três pilares da sustentabilidade.", facts: () => [] },
  env: { text: "Ambiental: recursos, energia, emissões, resíduos.", facts: () => [] },
  soc: { text: "Social: saúde, segurança, trabalho justo, comunidades.", facts: () => [] },
  econ: { text: "Econômico: custo, lucro, empregos.", facts: () => [] },
  core: { text: "Onde as três se sobrepõem: design sustentável.", facts: () => [] },
  kfull: { text: `Uma chaleira cheia até ${K.full} L.`, facts: () => [["energia para ferver", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `Uma chaleira com ${K.cup} L, uma caneca e o mínimo.`, facts: () => [["energia para ferver", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "A energia posta na água até agora, Q = mcΔT.", facts: () => [["economizada a cada fervura", `${f(K.save, 3)} kWh`], ["um ano", `${r0(K.year)} kWh`]] },
  linear: { text: "Extrair, fabricar, usar, descartar.", facts: () => [["material novo", `${F.n} cargas para ${F.n} produtos`]] },
  landfill: { text: "Aterro, crescendo a cada produto.", facts: () => [] },
  circular: { text: `Um circuito que recupera ${r0(F.r * 100)}% de cada produto.`, facts: () => [["material novo", `${f(F.virgin, 2)} cargas para ${F.n} produtos`]] },
  spine: { text: "A cadeia de valor: materiais, peças, produto, serviço, usuário.", facts: () => [] },
  inner: { text: "Manter e consertar: o ciclo mais curto.", facts: () => [] },
  tech: { text: "Circuitos técnicos: reutilizar, refabricar, reciclar.", facts: () => [] },
  bio: { text: "Circuitos biológicos: cascatas, bioquímicos, composto e biogás.", facts: () => [] },
  housing: { text: "A carcaça: uma bandeja e uma tampa.", facts: () => [] },
  fixings: { text: "As fixações, soltas em ordem.", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: "A bateria, a peça mais substituída.", facts: () => [["retirada após", `${D.tA} s`]] },
  dbars: { text: "Tempo para retirar a bateria.", facts: () => [['A', `${D.tA} s`], ["B (colado)", `${D.tB} s`]] },
  radar: { text: "Seis critérios, notas de 1 a 5; anéis em cada nota.", facts: () => [] },
  prodX: { text: "Garrafa X: notas médias do painel.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "Garrafa Y: notas médias do painel.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "As cinco etapas do ciclo de vida.", facts: () => [] },
  petbottle: { text: `Uma garrafa PET de ${M.PET.m * 1000} g.`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "A energia em cada etapa, MJ por garrafa (valores típicos aproximados).", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "PET descartável: uma garrafa nova a cada uso.", facts: () => [["por uso", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "Uma garrafa de aço reutilizável, lavada a cada uso.", facts: () => [["para fabricar e entregar", `${f(L.steelFixed, 1)} MJ`], ["por uso", `${L.steelUse} MJ`]] },
  even: { text: "O número de usos no ponto de equilíbrio.", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "Pontos de ecoindicador à medida que os usos aumentam (valores ilustrativos).", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};

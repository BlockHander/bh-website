// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Defesa contra doenças", sub: "barreiras, glóbulos brancos e anticorpos",
    body: `
      <p class="lede">Você está cercado de micróbios, e alguns deles podem viver em você à sua custa. O corpo os mantém do lado de fora, mata os que entram e se lembra deles.</p>
      <p>Na figura, os <b>anticorpos</b> (azul) encontram as bactérias (vermelho) pelas moléculas da sua superfície, ligam-se a elas e as aglutinam, de modo que um <b>fagócito</b> pode englobar tudo.</p>
      <p>Este capítulo vai de fora para dentro: os <b>patógenos</b>; as barreiras da pele e do muco; a coagulação; depois as duas camadas do sistema imunológico, a <b>inata</b> (rápida, igual todas as vezes) e a <b>adaptativa</b> (específica e com memória). Depois, o que dá errado e o que fazemos a respeito: o HIV, os antibióticos e a resistência, as vacinas e a imunidade coletiva, e como ler os dados de uma epidemia.</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "Anticorpos em bactérias",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Patógenos", sub: "o que causa doenças infecciosas",
    body: `
      <p class="lede">Uma <b>doença infecciosa</b> é causada por um <b>patógeno</b>, um organismo ou vírus que invade um hospedeiro, o prejudica e pode passar de um hospedeiro para outro.</p>
      <table class="data">
        <tr><th>patógeno</th><th>tamanho típico</th><th>exemplos</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["Vírus", "Bactérias", "Fungos", "Protistas"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>A maioria das bactérias, dos fungos e dos protistas não é patógena de forma alguma. Os vírus não são células e em geral não são considerados seres vivos; ainda assim, causam muitas doenças.</p>
      <p><b>Com que rapidez?</b> Algumas bactérias se dividem por fissão binária a cada ${M.FISSION.minutes} minutos em condições ideais. Em ${M.FISSION.hours} horas, isso dá ${M.FISSION_N} divisões:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>e é por isso que uma infecção pode se estabelecer antes de o sistema imunológico adaptativo ter tido tempo de responder.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "Quatro tipos de patógeno",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Pele e mucosas", sub: "a primeira linha: manter os invasores fora",
    body: `
      <p class="lede">A primeira defesa é uma barreira: a maioria dos patógenos nunca passa da pele e das mucosas.</p>
      <p><b>Pele.</b> Sua camada externa tem várias células de espessura, feita de células mortas cheias da proteína resistente <b>queratina</b>. Os micróbios não conseguem atravessá-la a menos que ela seja cortada, e as células mais externas são descamadas o tempo todo, levando micróbios com elas. As glândulas sebáceas secretam <b>sebo</b>, que mantém a pele úmida e levemente ácida, retardando o crescimento das bactérias.</p>
      <p>As <b>mucosas</b> revestem as vias respiratórias, o intestino e os tratos urinário e reprodutor: superfícies mais finas e macias, mantidas úmidas. As células caliciformes secretam <b>muco</b> pegajoso que retém micróbios e poeira. Nas vias respiratórias, os <b>cílios</b> batem em ondas e empurram o muco até a garganta, onde ele é engolido. O muco, as lágrimas e a saliva contêm <b>lisozima</b>, uma enzima que quebra as paredes celulares das bactérias.</p>
      <p>Os patógenos engolidos encontram o ácido do estômago, com pH de cerca de ${M.STOMACH_PH}, que mata a maioria deles.</p>
      <p>Essas defesas fazem parte do sistema inato: são iguais contra todo patógeno.</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "Pele e um revestimento ciliado das vias respiratórias",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Coagulação do sangue", sub: "fechando um corte",
    body: `
      <p class="lede">Um corte rompe a barreira. A coagulação o fecha rapidamente, impedindo a perda de sangue e a entrada de patógenos.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>As <b>plaquetas</b> são fragmentos de células no sangue, ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} em cada microlitro. Em um corte, elas aderem ao colágeno exposto e entre si, tampando a abertura, e liberam <b>fatores de coagulação</b>.</p>
      <p>Os fatores de coagulação desencadeiam uma <b>cascata</b> de reações, cada uma ativando a seguinte, de modo que um sinal pequeno é amplificado. Seus últimos passos: a proteína inativa <b>protrombina</b> é convertida na enzima <b>trombina</b>, e a trombina converte a proteína solúvel do plasma <b>fibrinogênio</b> em <b>fibrina</b> insolúvel.</p>
      <p>A fibrina forma uma malha de fios sobre a ferida (azul na figura) que retém plaquetas e hemácias: o coágulo. Exposto ao ar, ele seca e forma uma crosta.</p>
      <p>Por ser uma cascata, a coagulação acontece apenas onde é desencadeada. Um coágulo dentro de um vaso intacto (uma trombose) pode bloquear o fluxo de sangue, por exemplo em uma artéria coronária.</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "Plaquetas e fibrina fecham um corte",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Imunidade inata e adaptativa", sub: "igual todas as vezes, ou específica com memória",
    body: `
      <p class="lede">Os patógenos que passam pelas barreiras encontram os glóbulos brancos. Dois sistemas trabalham juntos.</p>
      <table class="data">
        <tr><th></th><th>inata</th><th>adaptativa</th></tr>
        <tr><td>presença</td><td>desde o nascimento, em todos os animais</td><td>se desenvolve após a exposição; vertebrados</td></tr>
        <tr><td>especificidade</td><td>ampla: reconhece características gerais dos patógenos</td><td>específica para um antígeno</td></tr>
        <tr><td>rapidez</td><td>em poucas horas</td><td>dias na primeira vez</td></tr>
        <tr><td>memória</td><td>nenhuma: a mesma resposta todas as vezes</td><td>sim: mais rápida e mais forte da próxima vez</td></tr>
        <tr><td>células</td><td>fagócitos (neutrófilos, macrófagos)</td><td>linfócitos (células B e T)</td></tr>
      </table>
      <table class="data">
        <tr><th>glóbulo branco</th><th>tipo</th><th>sistema</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>Os sistemas estão ligados: os macrófagos que englobaram um patógeno exibem seus antígenos e, assim, iniciam a resposta adaptativa, e os anticorpos da resposta adaptativa marcam os patógenos para os fagócitos.</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "Fagócitos e linfócitos",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Fagócitos", sub: "englobam e digerem",
    body: `
      <p class="lede">Um <b>fagócito</b> é um glóbulo branco que ingere patógenos por <b>fagocitose</b>, um tipo de endocitose, e os digere.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Os fagócitos reconhecem os patógenos como <b>não próprios</b> por moléculas da sua superfície que as células do próprio corpo não têm. Eles se movem por movimento ameboide e podem se espremer entre as células das paredes dos capilares para chegar a um local de infecção, atraídos por substâncias químicas liberadas ali.</p>
      <p>O fagócito estende <b>pseudópodes</b> em volta do patógeno; a membrana se funde e o patógeno fica dentro de uma vesícula. Os <b>lisossomos</b> se fundem com a vesícula e suas enzimas hidrolíticas o digerem.</p>
      <p>A fagocitose é inata e inespecífica: um fagócito pode englobar muitos tipos de patógeno. Ela é muito mais eficiente quando anticorpos já se ligaram ao patógeno.</p>
      <p>Muitos fagócitos mortos, com tecido morto e bactérias, formam o <b>pus</b> em um local de infecção.</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "Fagocitose",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Antígenos e anticorpos", sub: "reconhecimento pela forma",
    body: `
      <p class="lede">O sistema adaptativo reconhece os patógenos pelos seus <b>antígenos</b> e os destrói com <b>anticorpos</b>, produzidos pelos <b>linfócitos B</b>.</p>
      <p>Um <b>antígeno</b> é uma molécula que desencadeia a produção de anticorpos. Os antígenos costumam ser proteínas ou glicoproteínas (às vezes polissacarídeos) na superfície de um patógeno, ou uma toxina que ele libera. As nossas próprias células também têm antígenos, que o sistema imunológico normalmente trata como <b>próprios</b>; os antígenos A e B das hemácias são a razão pela qual o sangue de uma transfusão precisa ser compatível.</p>
      <p>Um <b>anticorpo</b> é uma proteína de ${M.AB.chains} cadeias polipeptídicas, ${M.AB.heavy} pesadas e ${M.AB.light} leves, mantidas por pontes dissulfeto em forma de Y. As pontas dos braços são as <b>regiões variáveis</b>, diferentes em cada tipo de anticorpo: cada uma forma um sítio de ligação cuja forma e cujas cargas se encaixam em um antígeno. A haste é a <b>região constante</b>, que outras partes do sistema imunológico reconhecem.</p>
      <p>Com ${M.AB.sites} sítios de ligação, um anticorpo pode ligar dois patógenos. Os anticorpos ajudam por meio de:</p>
      <ul>
        <li><b>aglutinação</b>: unir os patógenos, de modo que os fagócitos englobem muitos de uma vez;</li>
        <li><b>neutralização</b>: cobrir os locais que os vírus usam para entrar nas células, ou bloquear toxinas;</li>
        <li><b>marcação</b>: tornar os patógenos mais fáceis de os fagócitos reconhecerem;</li>
        <li><b>ativação do complemento</b>: proteínas que abrem buracos nas membranas das bactérias.</li>
      </ul>
      <p>Cada linfócito B produz apenas um tipo de anticorpo, que também carrega na superfície como receptor. O corpo tem milhões de células B diferentes, então algumas se encaixarão em quase qualquer antígeno.</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "Um anticorpo e seu antígeno",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Seleção clonal", sub: "o que se encaixa é multiplicado",
    body: `
      <p class="lede">Entre milhões de células B, só são necessárias as poucas cujos anticorpos se encaixam no novo antígeno. O corpo as seleciona e faz muitas cópias.</p>
      <ol>
        <li>Um macrófago engloba o patógeno e <b>apresenta</b> seus antígenos na própria superfície.</li>
        <li>Uma <b>célula T auxiliar</b> com um receptor que se encaixa no antígeno se liga a ele e é ativada.</li>
        <li>Uma célula B cujos receptores de anticorpo se encaixam no antígeno se liga a ele. A célula T auxiliar ativada se liga a essa célula B e a ativa, diretamente e liberando substâncias de sinalização (citocinas).</li>
        <li>A célula B ativada se divide várias vezes por mitose: a <b>expansão clonal</b>. Todas as células do clone produzem o mesmo anticorpo.</li>
        <li>A maioria se torna <b>plasmócitos</b>, com muito RE rugoso, que secretam o anticorpo em grande quantidade por alguns dias ou semanas. Algumas se tornam <b>células de memória</b>, de vida longa.</li>
      </ol>
      <p>Isso é a <b>seleção clonal</b>: o antígeno seleciona o clone. A ativação precisa tanto do antígeno quanto de uma célula T auxiliar, o que protege contra um ataque ao que é próprio.</p>
      <p><b>Exemplo.</b> Se uma célula B ativada se dividisse a cada ${M.CLONE.hours} horas (uma taxa hipotética) por ${M.CLONE_DAYS} dias, seriam ${M.CLONE_N} divisões: ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} células a partir de uma. A figura mostra ${M.CLONE.gens} divisões, ${M.cellsAfter(M.CLONE.gens)} células.</p>
      <p>Isso leva dias, e é por isso que a primeira resposta a um patógeno novo é lenta.</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "Seleção e expansão clonal",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Memória imunológica", sub: "mais rápida e mais forte na segunda vez",
    body: `
      <p class="lede">A <b>imunidade</b> é a resistência a uma doença infecciosa, devida à presença de anticorpos ou células de memória contra o seu patógeno.</p>
      <p>Depois que uma infecção é eliminada, os plasmócitos morrem e os níveis de anticorpos caem. As <b>células de memória</b> permanecem, por anos ou por toda a vida.</p>
      <p>Em uma segunda exposição ao mesmo antígeno, as células de memória se dividem de imediato em plasmócitos. A <b>resposta secundária</b> é mais rápida, muito maior e dura mais, de modo que o patógeno costuma ser destruído antes de causar sintomas.</p>
      <table class="data">
        <tr><th>na figura</th><th>primária</th><th>secundária</th></tr>
        <tr><td>exposição</td><td>dia ${M.MEM.p1[0]}</td><td>dia ${M.MEM.p2[0]}</td></tr>
        <tr><td>dias até o pico</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>aumento do anticorpo no pico</td><td>1×</td><td>cerca de ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(Valores ilustrativos; note que a escala é logarítmica.) Essa é a imunidade adquirida ativa. Um bebê recebe imunidade passiva por anticorpos que passam pela placenta e pelo leite: ela funciona de imediato, mas não são produzidas células de memória, então ela diminui.</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "Respostas primária e secundária",
  },
  {
    kicker: "C3.2 · IB Biology", title: "HIV e AIDS", sub: "um vírus que ataca o sistema imunológico",
    body: `
      <p class="lede">O HIV infecta e destrói justamente as células que coordenam a resposta adaptativa, as <b>células T auxiliares</b>.</p>
      <p><b>Transmissão.</b> O HIV passa pelos líquidos corporais: sangue, sêmen, secreção vaginal e leite materno. Ele se espalha por sexo sem proteção, por agulhas compartilhadas entre usuários de drogas, da mãe para o bebê durante o parto ou a amamentação e, no passado, por transfusões de sangue não testado.</p>
      <p><b>Infecção.</b> O HIV se liga aos receptores <b>CD4</b> das células T auxiliares e entra. É um retrovírus: sua enzima transcriptase reversa copia seu RNA em DNA, que é incorporado aos cromossomos da própria célula. A célula produz novos vírus, que brotam dela (figura), e as células infectadas acabam sendo destruídas.</p>
      <p>Sem tratamento, a contagem de células T auxiliares cai lentamente ao longo dos anos. Uma contagem saudável é de ${M.HIV.normal[0]}–${M.HIV.normal[1]} por mm<sup>3</sup> de sangue; abaixo de ${M.HIV.aids}, a pessoa tem <b>AIDS</b> (síndrome da imunodeficiência adquirida). Na curva ilustrativa da figura, a contagem cai ${M.CD4_RATE} por mm<sup>3</sup> por ano e cruza ${M.HIV.aids} depois de cerca de ${Math.round(M.AIDS_YEAR)} anos.</p>
      <p>Sem células T auxiliares, as células B não são ativadas e os anticorpos não são produzidos, de modo que as <b>infecções oportunistas</b> que um sistema imunológico saudável controlaria, como pneumonia, tuberculose e alguns cânceres, tornam-se ameaças à vida.</p>
      <p>Os medicamentos antirretrovirais mantêm o vírus sob controle, de modo que as pessoas com HIV que são tratadas podem viver muito tempo e não o transmitem.</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "Brotamento do HIV; a contagem de células T",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Antibióticos e resistência", sub: "seleção natural em uma placa de Petri",
    body: `
      <p class="lede">Os <b>antibióticos</b> são substâncias químicas que matam as bactérias ou interrompem seu crescimento, bloqueando processos de que as bactérias precisam e que as células humanas não têm.</p>
      <table class="data">
        <tr><th>o antibiótico bloqueia</th><th>exemplo</th><th>por que nossas células não são prejudicadas</th></tr>
        <tr><td>a síntese da parede celular</td><td>penicilina</td><td>as células animais não têm parede celular</td></tr>
        <tr><td>a síntese de proteínas em ribossomos 70S</td><td>estreptomicina, tetraciclina</td><td>o nosso citoplasma tem ribossomos 80S</td></tr>
      </table>
      <p>Os antibióticos não funcionam contra <b>vírus</b>: os vírus não têm metabolismo próprio e usam os ribossomos e as enzimas da célula hospedeira. As infecções virais precisam de medicamentos antivirais, ou de vacinas para preveni-las.</p>
      <p><b>Resistência.</b> Em uma grande população de bactérias, algumas podem, por mutação ou por receber um gene de outra bactéria (em um plasmídeo), resistir a um antibiótico. Quando ele é usado, as sensíveis morrem e as resistentes sobrevivem e se multiplicam: <b>seleção natural</b>. A figura começa com ${M.RES.resistant} células resistentes em ${M.RES.n}.</p>
      <p><b>Exemplo.</b> Se ${M.SURV.start} sobreviventes resistentes se dividirem a cada ${M.SURV.minutes} minutos, em ${M.SURV.hours} horas (${M.SURV_N} divisões) haverá ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)}.</p>
      <p>O uso excessivo espalha a resistência: antibióticos dados para infecções virais, tratamentos não concluídos e uso rotineiro em animais de criação. O MRSA (<i>Staphylococcus aureus</i> resistente à meticilina) e a tuberculose multirresistente são resistentes a muitos antibióticos.</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "Seleção para resistência",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Vacinas e imunidade coletiva", sub: "memória sem a doença",
    body: `
      <p class="lede">Uma <b>vacina</b> expõe o sistema imunológico aos antígenos de um patógeno sem causar a doença, de modo que as células de memória são produzidas com antecedência.</p>
      <p>As vacinas podem conter um patógeno enfraquecido (atenuado) ou morto, uma toxina inativada, proteínas antigênicas purificadas, ou mRNA ou DNA que faz as próprias células do corpo produzirem o antígeno por um curto período. Segue-se a resposta primária, com seleção clonal e células de memória; uma dose de reforço dá uma resposta secundária e uma proteção mais longa.</p>
      <p><b>Imunidade coletiva.</b> Quando há pessoas imunes em número suficiente, uma pessoa infectada raramente encontra alguém suscetível, as cadeias de transmissão se rompem e até os não vacinados (bebês, pessoas que não podem ser vacinadas) ficam protegidos.</p>
      <p>Se cada caso infectasse <i>R</i><sub>0</sub> outras pessoas em uma população totalmente suscetível, a parcela <i>p</i> que precisa ser imune é</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>doença</th><th><i>R</i><sub>0</sub> (aproximado)</th><th>limiar de imunidade coletiva</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>Na figura, cada cidade começa com um caso. Com ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} vacinados, a doença se espalha para ${M.TOWNS[0].infected} pessoas; com ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)}, não infecta mais ninguém.</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "Duas cidades, um caso em cada",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Zoonoses e epidemias", sub: "lendo os dados de um surto",
    body: `
      <p class="lede">Uma <b>zoonose</b> é uma doença infecciosa que passa de outros animais para os seres humanos. A maioria das novas doenças infecciosas são zoonoses.</p>
      <table class="data">
        <tr><th>zoonose</th><th>vinda de</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>O risco aumenta com o contato próximo entre pessoas e animais: a agropecuária, o comércio de animais silvestres e o desmatamento.</p>
      <p><b>Uma curva epidêmica.</b> A figura é um modelo simples (hipotético): ${big(M.SIR.N)} pessoas, ${M.SIR.I0} primeiros casos, <i>R</i><sub>0</sub> = ${M.SIR.R0}, cada caso contagioso por ${M.SIR.days} dias e nenhuma medida de controle. Os casos crescem primeiro de forma exponencial, dobrando a cada ${f(M.DOUBLING, 1)} dias; a curva atinge o pico no dia ${M.PEAK_DAY}, com cerca de ${big(Math.round(M.PEAK_CASES / 100) * 100)} novos casos por dia, quando tantas pessoas já estão imunes que cada caso infecta menos de uma outra; ao final, ${pct(M.ATTACK)} foram infectadas. Lockdowns, distanciamento e vacinas reduzem o <i>R</i> efetivo e achatam a curva.</p>
      <p><b>Avaliar os dados</b> de uma epidemia real, como a da COVID-19:</p>
      <ul>
        <li>A <b>taxa de letalidade</b> é mortes ÷ casos confirmados: ${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}% (números hipotéticos). Se muitos casos leves nunca são testados, ela superestima o risco por infecção.</li>
        <li>As mortes atrasam semanas em relação às infecções, então uma contagem de mortes em alta pode vir depois de uma contagem de casos em queda.</li>
        <li>A contagem de casos depende de quanto se testa; o excesso de mortalidade (mortes acima do usual para a estação) evita esse viés.</li>
        <li>Compare per capita e em escala logarítmica quando o crescimento é exponencial.</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "Uma curva epidêmica",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["infectados até agora", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "Bactérias: um patógeno. As saliências vermelhas são antígenos, moléculas da sua superfície que o sistema imunológico reconhece como não próprias.", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "Anticorpos: proteínas em forma de Y produzidas por plasmócitos. Cada um se liga a um antígeno; com dois sítios de ligação, aglutinam os patógenos.", facts: () => [["sítios de ligação", `${M.AB.sites}`]] },
  phagocyte: { text: "Um fagócito: engloba patógenos, mais facilmente quando anticorpos os marcaram.", facts: () => [] },
  virus: { text: "Um vírus: material genético em uma capa de proteína, com proteínas de superfície que funcionam como antígenos. Só se replica dentro de uma célula hospedeira.", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "influenza, sarampo, HIV"]] },
  bacterium: { text: "Uma bactéria se dividindo por fissão binária. As patogênicas prejudicam as células ou liberam toxinas.", facts: () => [['size', M.PATHOGENS[1][1]], ["divisão mais rápida", `cerca de a cada ${M.FISSION.minutes} min`]] },
  fungus: { text: "Uma levedura, um fungo unicelular, brotando; outros fungos crescem como fios (hifas). A Candida causa candidíase.", facts: () => [['walls', 'chitin']] },
  protist: { text: "Plasmodium, o protista que causa a malária, dentro de uma hemácia. É transmitido por mosquitos.", facts: () => [["célula hospedeira", "glóbulo vermelho"]] },
  skin: { text: "A camada externa da pele: células mortas cheias de queratina, uma barreira resistente e impermeável que é descamada o tempo todo.", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "As bactérias pousam na pele, mas não atravessam a pele intacta; são eliminadas com as células mortas.", facts: () => [] },
  mucosa: { text: "Uma mucosa: um epitélio vivo mantido úmido pelo muco das células caliciformes.", facts: () => [['lines', "vias respiratórias, intestino, tratos urinário e reprodutor"]] },
  cilia: { text: "Os cílios das células epiteliais batem em ondas coordenadas, levando o muco para cima e para fora das vias respiratórias.", facts: () => [["batimentos por ciclo (figura)", `${M.BAR.beat}`]] },
  mucus: { text: "Muco: pegajoso, retém micróbios e poeira; também contém lisozima, que ataca as paredes das bactérias.", facts: () => [] },
  wall: { text: "A parede de um vaso sanguíneo, cortada. O colágeno exposto sob ela é onde as plaquetas aderem.", facts: () => [] },
  platelets: { text: "Plaquetas: fragmentos de células. Em um corte, elas aderem, formam um tampão e liberam fatores de coagulação.", facts: s => [['now', M.clotStep(s.c)], ["no sangue", `${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} por µL`]] },
  fibrin: { text: "Fibrina: fios de proteína insolúveis produzidos a partir do fibrinogênio solúvel pela trombina. Formam a malha do coágulo.", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "Hemácias passando; algumas ficam presas na malha de fibrina e passam a fazer parte do coágulo.", facts: () => [] },
  bleed: { text: "O sangue escapa pelo corte até o coágulo vedá-lo.", facts: () => [] },
  neut: { text: "Um neutrófilo: o glóbulo branco mais comum, um fagócito com núcleo de vários lobos. Parte do sistema inato.", facts: () => [["parcela dos glóbulos brancos", "cerca de 50–70%"]] },
  macro: { text: "Um macrófago: um fagócito grande e de vida longa. Depois de englobar um patógeno, apresenta seus antígenos às células T auxiliares.", facts: () => [['system', "inata (e dá início à adaptativa)"]] },
  bcell: { text: "Um linfócito B: carrega na superfície cópias do seu único tipo de anticorpo, como receptores.", facts: () => [['system', 'adaptive']] },
  tcell: { text: "Um linfócito T auxiliar: seus receptores reconhecem o antígeno apresentado pelos macrófagos; ele então ativa as células B correspondentes.", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "Um fagócito: engloba a bactéria por endocitose e a digere.", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "A bactéria: reconhecida como não própria por moléculas da sua superfície.", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "O fagossomo: a vesícula em que a bactéria acaba, feita da própria membrana do fagócito.", facts: () => [] },
  plyso: { text: "Lisossomos: fundem-se com o fagossomo e liberam enzimas hidrolíticas que digerem a bactéria.", facts: () => [] },
  pseudo: { text: "Pseudópodes: extensões do fagócito que se fecham em volta da bactéria.", facts: () => [] },
  antibody: { text: "Um anticorpo: 2 cadeias pesadas e 2 leves unidas por pontes dissulfeto. As regiões variáveis nas pontas formam os sítios de ligação.", facts: () => [['chains', `${M.AB.chains}`], ["sítios de ligação", `${M.AB.sites}`]] },
  antigen: { text: "O antígeno correspondente: sua forma e suas cargas se encaixam no sítio de ligação, então ele se liga.", facts: () => [] },
  wrong: { text: "Um antígeno diferente: não se encaixa no sítio de ligação deste anticorpo, então não se liga. Outro anticorpo se ligaria.", facts: () => [] },
  bcells: { text: "Células B, cada uma com um receptor de anticorpo diferente (mostrado pela forma das pontas). Só um se encaixa no antígeno.", facts: () => [] },
  cantigen: { text: "O antígeno se liga apenas aos receptores que se encaixam nele.", facts: () => [] },
  helper: { text: "Uma célula T auxiliar, já ativada pelo antígeno apresentado em um macrófago, agora ativa a célula B selecionada.", facts: () => [] },
  clone: { text: "Expansão clonal: a célula B ativada se divide por mitose, várias vezes; todos os seus descendentes produzem o mesmo anticorpo.", facts: s => [["divisões até agora", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "Plasmócitos: cheios de RE rugoso, secretam o anticorpo em grande quantidade e morrem depois de dias ou semanas.", facts: () => [] },
  memoryc: { text: "Células de memória: de vida longa; em uma segunda exposição, dividem-se de imediato, dando uma resposta rápida e forte.", facts: () => [] },
  response: { text: "Nível de anticorpos ao longo do tempo (escala logarítmica, ilustrativo). A resposta secundária é mais rápida e muito maior.", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "As duas exposições ao mesmo antígeno: uma infecção, ou uma dose de vacina e um reforço.", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "Uma célula T auxiliar infectada pelo HIV, que entrou pelos seus receptores CD4. Seu DNA agora carrega os genes do vírus.", facts: () => [] },
  virions: { text: "Novas partículas de HIV brotando da célula infectada, cada uma envolta em um pedaço da sua membrana.", facts: () => [] },
  cd4curve: { text: "Células T auxiliares por mm³ de sangue em uma infecção por HIV sem tratamento (ilustrativo): uma queda rápida, uma recuperação parcial e depois uma queda lenta.", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} por mm³`]]; } },
  aidsline: { text: `Abaixo de ${M.HIV.aids} células T auxiliares por mm³, a pessoa tem AIDS: as infecções oportunistas se instalam.`, facts: () => [["alcançado após (figura)", `cerca de ${Math.round(M.AIDS_YEAR)} anos`]] },
  dish: { text: "Uma placa com uma espécie de bactéria, a maioria sensível ao antibiótico.", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "Bactérias sensíveis: o antibiótico as mata.", facts: () => [["no início", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "Bactérias resistentes: sobrevivem e, sem concorrentes, se multiplicam. A população seguinte é resistente.", facts: () => [["no início", `${M.RES.resistant}`]] },
  antibiotic: { text: "O antibiótico se difunde do disco para o ágar.", facts: () => [] },
  vaccinated: { text: "Pessoas vacinadas: imunes, então não pegam a doença nem a transmitem.", facts: s => [["cidade A", town(0)(s)[1][1] + ' infected'], ["cidade B", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "Pessoas suscetíveis: não imunes. Se serão alcançadas depende de quem está entre elas e um caso.", facts: () => [] },
  infected: { text: "As pessoas infectadas transmitem a doença para vizinhos suscetíveis.", facts: town(0) },
  recovered: { text: "Pessoas recuperadas: imunes depois (neste modelo).", facts: () => [] },
  epicurve: { text: "Novos casos por dia em um modelo epidêmico simples (hipotético, sem medidas de controle). A área sombreada são os casos até agora.", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["novos casos", big(M.epiAt(d))]]; } },
  peak: { text: "O pico: a partir daqui, cada caso infecta menos de uma outra pessoa, porque tantas já estão imunes.", facts: () => [['day', `${M.PEAK_DAY}`], ["novos casos", big(M.PEAK_CASES)]] },
};

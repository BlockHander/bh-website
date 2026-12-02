// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Uso da terra e da água", sub: "agricultura, pesca, mineração, cidades e sustentabilidade",
    body: `
      <p class="lede">As pessoas transformam terra e água em alimentos, madeira, metal e lugares para morar. Esta unidade pergunta quanto custa cada um desses usos e como tirar o que precisamos sem esgotá-lo.</p>
      <p>A figura mede toda a demanda de uma vez. A <b>pegada ecológica</b> da humanidade é de cerca de ${FT.per} hectares globais de terra e água produtivas por pessoa, enquanto a Terra renova cerca de ${FT.bio}: usamos o que ${F(M.EARTHS, 1)} Terras renovariam. A maior parte, cerca de ${pct(FT.carbon)}, é a floresta que seria necessária para absorver nosso dióxido de carbono (em vermelho).</p>
      <p>As páginas vão uso por uso: um recurso compartilhado sem regras (5.1), florestas cortadas (5.2), agricultura (5.3 a 5.7: a Revolução Verde, aração e fertilizantes, irrigação, controle de pragas, carne), pesca (5.8), mineração (5.9) e cidades (5.10).</p>
      <p>Depois vêm as medidas, as pegadas e o rendimento sustentável (5.11, 5.12), e os remédios: menos escoamento urbano, manejo integrado de pragas, agricultura sustentável, aquicultura e manejo florestal sustentável (5.13 a 5.17).</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "A pegada ecológica",
  },
  {
    kicker: '5.1', title: "A tragédia dos comuns", sub: "um recurso compartilhado, usado por cada um em benefício próprio",
    body: `
      <p class="lede">A <b>tragédia dos comuns</b> sugere que os indivíduos usarão um recurso compartilhado em seu próprio interesse, e não pelo bem comum, e assim o esgotarão.</p>
      <p>Um <b>bem comum</b> é um recurso que ninguém possui e que qualquer um pode usar: um pasto comum, os peixes do alto-mar, a água subterrânea sob muitas fazendas, o ar. Cada usuário recebe todo o benefício de tirar mais, mas arca apenas com uma parte do dano, que recai sobre todos.</p>
      <p><b>A figura</b> (um pasto hipotético). ${H.herders} pastores o compartilham. Com <i>n</i> vacas pastando, cada uma dá ${H.v0}(1 − <i>n</i>/${H.max}) litros de leite por dia, já que dividem o capim. O pasto como um todo dá o máximo de leite, ${k(M.total(M.BEST))} L por dia, com ${M.BEST} vacas: o topo da curva.</p>
      <p><b>Por que ele passa de ${M.BEST}.</b> Com ${M.EX_N} vacas, cada pastor possui ${M.EX_N / H.herders}. Se um acrescenta uma vaca, ele ganha todo o leite dela, mas cada uma de suas ${M.EX_N / H.herders} vacas agora dá ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L a menos:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>As outras ${M.EX_N - M.EX_N / H.herders} vacas perdem ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L entre si, então o pasto como um todo perde ${F(-M.changeToAll(M.EX_N), 1)} L por dia. Todo pastor raciocina do mesmo modo, e acrescentar uma vaca continua compensando até haver ${M.STOP}, bem além de ${M.BEST}, com o capim pastado rente (as vacas vermelhas são as que passam do número ideal).</p>
      <p><b>Bens comuns reais.</b> O sobrepastejo de terras comuns, a sobrepesca e a poluição do ar e da água: o poluidor fica com a economia enquanto todos dividem o dano. Os remédios incluem regulamentação (cotas, licenças), propriedade privada ou comunitária e usuários que combinam regras e vigiam uns aos outros, como Elinor Ostrom descobriu que muitas comunidades fazem.</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "Um pasto compartilhado",
  },
  {
    kicker: '5.2', title: "Corte raso", sub: "todas as árvores de um bloco, cortadas de uma vez",
    body: `
      <p class="lede">O <b>corte raso</b> remove todas as árvores de uma área de uma só vez. É o modo mais barato e rápido de colher madeira, então pode ser vantajoso economicamente, mas prejudica a terra e a água ao redor.</p>
      <p><b>Erosão do solo.</b> As raízes já não seguram o solo, e nenhuma copa ou serapilheira amortece a chuva. O solo é lavado para os riachos, onde o sedimento turva a água e sufoca ovos de peixes.</p>
      <p><b>Solo e riachos mais quentes.</b> Sem sombra, a luz solar chega diretamente ao chão e à água. A água mais quente retém menos oxigênio dissolvido.</p>
      <p><b>Inundações.</b> As árvores absorvem água e a transpiram, e o solo da floresta a absorve. Sem elas, mais chuva escorre, e mais depressa, então os riachos sobem mais depois das tempestades. Os nutrientes também são lixiviados: quando o experimento de Hubbard Brook, em New Hampshire, desmatou uma pequena bacia hidrográfica na década de 1960, seu riacho levou muito mais água e nitrato do que a bacia vizinha não cortada.</p>
      <p><b>Carbono e ar limpo.</b> As florestas absorvem poluentes e armazenam carbono. Cortar e queimar árvores libera seu carbono como CO<sub>2</sub>, o que contribui para a mudança climática.</p>
      <p><b>A figura.</b> Uma encosta de ${M.N_TREES} árvores; um bloco de ${M.N_CUT} é derrubado. Na chuva, o solo do bloco desnudo (em vermelho) é lavado para o riacho, enquanto a floresta ao lado resiste. Depois o bloco rebrota, o que numa floresta real leva décadas.</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "Uma encosta desmatada por corte raso sob a chuva",
  },
  {
    kicker: '5.3', title: "A Revolução Verde", sub: "mais grãos por hectare",
    body: `
      <p class="lede">A <b>Revolução Verde</b> foi uma mudança para novos métodos agrícolas, a partir de meados do século 20, para aumentar a produção de alimentos. Funcionou, com resultados positivos e negativos.</p>
      <p><b>Os métodos.</b> Variedades de alto rendimento, como o trigo de caule curto de Norman Borlaug, cultivado primeiro no México e depois na Índia e no Paquistão, que direcionam mais de cada planta para o grão; mais tarde, culturas geneticamente modificadas (transgênicas). Fertilizantes sintéticos, irrigação e pesticidas para alimentá-las, regá-las e protegê-las. E a <b>mecanização</b>: tratores e colheitadeiras no lugar de pessoas e animais.</p>
      <table class="data">
        <tr><th>ano</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>rendimento mundial de cereais (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>O rendimento mundial de cereais subiu de cerca de ${F(y0[1], 2)} toneladas por hectare em ${y0[0]} para cerca de ${F(yN[1], 2)} em ${yN[0]}, ${F(M.YIELD_X, 0)} vezes mais, enquanto a área plantada cresceu muito menos (valores aproximados, da FAO).</p>
      <p><b>Positivo.</b> Mais alimento na mesma terra, então foi preciso desmatar menos floresta e campo, e a mecanização elevou os lucros e a eficiência das fazendas.</p>
      <p><b>Negativo.</b> As máquinas funcionam com combustíveis fósseis, e o fertilizante nitrogenado sintético é feito com gás natural, então a agricultura passou a depender deles. O escoamento de fertilizantes causa eutrofização; a irrigação esgota aquíferos e pode salinizar o solo; as pragas evoluem resistência aos pesticidas. Campos plantados com uma única variedade de alto rendimento (uma <b>monocultura</b>) perdem diversidade genética, então uma única doença pode varrê-los.</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "Rendimento mundial de cereais",
  },
  {
    kicker: '5.4', title: "Impactos das práticas agrícolas", sub: "aração, corte e queima e fertilizantes",
    body: `
      <p class="lede">Algumas práticas agrícolas comuns danificam a terra de que dependem: a aração, a agricultura de corte e queima e o uso excessivo de fertilizantes.</p>
      <p><b>A aração</b> mistura e revolve o solo para enterrar ervas daninhas e preparar o leito de semeadura. Ela deixa o solo solto e descoberto, aumentando a erosão da camada superficial e a perda de sua matéria orgânica, e acrescenta poeira (material particulado) ao ar. Na figura, a mesma chuva leva muito mais solo (em vermelho) do campo arado do que do campo em plantio direto, onde os restos da colheita do ano passado cobrem o chão.</p>
      <p><b>A agricultura de corte e queima</b> corta e queima a floresta para abrir terra para lavouras. As cinzas fertilizam o solo, mas só por alguns anos; depois o agricultor segue em frente e desmata mais. A queima libera CO<sub>2</sub> e outros gases de efeito estufa e destrói hábitat.</p>
      <p><b>Fertilizantes.</b> Os fertilizantes <b>sintéticos</b> fornecem nitrogênio, fósforo e potássio em formas que as plantas absorvem de imediato, mas nenhuma matéria orgânica. Os fertilizantes <b>orgânicos</b>, como esterco e composto, acrescentam matéria orgânica e liberam seus nutrientes devagar. O que a lavoura não absorve pode sair do campo.</p>
      <p><b>A figura.</b> Espalham-se ${M.FERT.applied} kg de nitrogênio por hectare (um campo hipotético); a lavoura absorve cerca de metade, ${M.N_UPTAKE} kg (em preto). O nitrato é muito solúvel e não é retido pelas partículas do solo, então grande parte dos outros ${M.N_LOST} kg é lixiviada para a água subterrânea ou escoa (em vermelho), onde pode poluir a água potável e causar eutrofização. O fosfato adere às partículas do solo, então sai com o solo erodido.</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "Campos arados e não arados",
  },
  {
    kicker: '5.5', title: "Métodos de irrigação", sub: "cerca de 70% da água doce que as pessoas usam vai para a agricultura",
    body: `
      <p class="lede">Em escala global, aproximadamente ${pct(M.AG_SHARE)} do consumo humano de água doce é usado na agricultura, principalmente para irrigar lavouras. O modo como a água chega ao campo decide quanto dela é desperdiçado.</p>
      <table class="data">
        <tr><th>método</th><th>como</th><th>perdido por evaporação e escoamento</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>cerca de ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p>A irrigação por <b>sulcos</b> é barata, mas perde cerca de um terço de sua água. A irrigação por <b>inundação</b> pode encharcar o solo. Os sistemas de <b>aspersão</b> perdem menos, mas custam mais e precisam de energia para bombear. A irrigação por <b>gotejamento</b> é a mais eficiente, mas seu custo faz com que seja menos difundida.</p>
      <p><b>Exemplo.</b> As raízes de um campo precisam de ${k(NEED)} m³ de água. O agricultor precisa aplicar ${k(NEED)}/(1 − parcela perdida): ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}.</p>
      <p><b>Encharcamento</b>: água demais embebe o campo, o lençol freático sobe e as raízes, privadas de ar, não conseguem absorver água. <b>Salinização</b>: a água de irrigação carrega sais dissolvidos e, quando evapora, os sais ficam; com os anos o solo se torna tóxico para as plantas. A irrigação por gotejamento e a lavagem do solo com água doce podem evitá-la.</p>
      <p>Os <b>aquíferos</b> podem ser severamente esgotados quando bombeados para irrigação mais rápido do que se reabastecem, como aconteceu com o Aquífero Ogallala sob as Grandes Planícies dos EUA.</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "Quatro formas de irrigar",
  },
  {
    kicker: '5.6', title: "Métodos de controle de pragas", sub: "pesticidas, resistência e culturas geneticamente modificadas",
    body: `
      <p class="lede">O controle de pragas reduz os danos das pragas às lavouras e aumenta a produtividade agrícola. Suas ferramentas mais comuns são produtos químicos: herbicidas, fungicidas, raticidas e inseticidas, chamados em conjunto de pesticidas.</p>
      <p><b>Resistência.</b> Um pesticida é um poderoso agente de seleção. Alguns indivíduos de uma população de pragas têm uma característica herdável que lhes permite sobreviver a ele. Eles vivem, se reproduzem e transmitem a característica, de modo que, após algumas gerações, o pesticida quase não funciona. (Como é o ser humano que impõe a seleção, trata-se de uma forma de seleção artificial.) Os agricultores então pulverizam mais ou trocam por um produto novo.</p>
      <p><b>A figura</b> (hipotética). ${pct(R.p0)} dos insetos começam resistentes. Cada pulverização mata ${pct(1 - R.sS)} dos insetos suscetíveis, mas apenas ${pct(1 - R.sR)} dos resistentes, e os sobreviventes se reproduzem até voltar ao mesmo número. A parcela de resistentes após uma pulverização é</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>e por isso sobe de ${pct(R.p0)} para ${F(100 * M.pGen(1), 0)}%, ${F(100 * M.pGen(2), 0)}% e ${F(100 * M.pGen(3), 0)}% em três gerações.</p>
      <p><b>Danos além da praga.</b> Os pesticidas podem matar espécies que não são o alvo, como polinizadores e os predadores que se alimentavam da praga, e podem ser carregados pela água para rios e lagos.</p>
      <p><b>As culturas geneticamente modificadas</b> podem ser feitas mais resistentes a pragas e doenças: o milho e o algodão Bt produzem uma proteína tóxica para certos insetos, e as culturas tolerantes a herbicidas sobrevivem à pulverização que mata as ervas daninhas. Mas plantar a mesma variedade modificada em toda parte reduz a diversidade genética da cultura, e o uso intenso de um único herbicida selecionou ervas daninhas resistentes.</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "Seleção para resistência",
  },
  {
    kicker: '5.7', title: "Métodos de produção de carne", sub: "confinamentos e CAFOs, pastejo rotacionado e criação a campo",
    body: `
      <p class="lede">A carne é produzida em confinamentos e em <b>operações concentradas de alimentação animal (CAFOs)</b>, e em sistemas baseados em pastagem, como o <b>pastejo rotacionado</b> e o <b>pastejo a campo</b>.</p>
      <p><b>Os CAFOs</b> mantêm os animais em espaços confinados e os alimentam com dietas à base de grãos e soja. Podem ser mais eficientes economicamente, o que reduz os custos para os consumidores. Mas concentram o esterco: o esterco de um CAFO pode contaminar os cursos de água próximos se não for bem manejado. E o uso rotineiro de antibióticos nos CAFOs pode contribuir para o risco global de resistência a antibióticos.</p>
      <p><b>Os sistemas a campo ou baseados em pastagem</b> deixam os animais se alimentar de capim ou forragem durante a maior parte da vida. O esterco leva nutrientes ao solo da pastagem, mas o escoamento e a erosão continuam sendo riscos se os animais forem mantidos em alta densidade. O pastejo rotacionado pode tornar esses sistemas mais sustentáveis. Eles precisam de mais terra, o que eleva os custos para os consumidores, e nem todos os sistemas a campo são livres de antibióticos.</p>
      <p><b>Carne e recursos.</b> A produção de carne exige mais terra, água e energia por grama de proteína do que os alimentos vegetais, e acrescenta poluição por nutrientes e gases de efeito estufa, como o metano (da digestão dos ruminantes e do esterco). Seus impactos variam conforme o tipo de rebanho e as práticas usadas:</p>
      <table class="data">
        <tr><th>por 100 g de proteína</th><th>terra (m²)</th><th>gás de efeito estufa (kg CO<sub>2</sub>-eq)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(Medianas globais, Poore e Nemecek, 2018.) A carne bovina de um rebanho de corte exige cerca de ${Math.round(beef.land / poultry.land)} vezes a terra necessária para o frango e ${Math.round(beef.land / tofu.land)} vezes a do tofu para a mesma quantidade de proteína.</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "Um CAFO e uma pastagem",
  },
  {
    kicker: '5.7', title: "Sobrepastejo e desertificação", sub: "mais animais do que o capim consegue repor",
    body: `
      <p class="lede">O <b>sobrepastejo</b> ocorre quando a população de gado excede a capacidade da terra de regenerar a vegetação.</p>
      <p>Ele reduz a cobertura vegetal, e o solo nu é erodido e pisoteado até ficar compactado; os três efeitos reduzem a fertilidade do solo. O sobrepastejo também reduz a biodiversidade e diminui o carbono armazenado nas plantas e no solo.</p>
      <p><b>Desertificação.</b> Em regiões áridas e semiáridas, o sobrepastejo pode levar à <b>desertificação</b>: a terra produtiva se degrada e vira uma terra semelhante a um deserto, que já não sustenta muita vida vegetal. Esforços de restauração, a conservação do solo e melhores práticas de pastejo podem retardar ou reverter o processo.</p>
      <p><b>A figura.</b> À esquerda, ${M.GRAZE.n} animais pastam em um único pasto sem descanso. O capim é comido mais rápido do que cresce de novo, o solo fica exposto e é levado pelo vento e pela água (vermelho); o capim só volta quando o rebanho é retirado. À direita, os mesmos ${M.GRAZE.n} animais são movidos por ${M.GRAZE.paddocks} piquetes em sequência, um quarto do tempo em cada um: cada piquete é pastejado até a metade e depois descansa três vezes mais tempo enquanto o capim rebrota. Isso é o <b>pastejo rotacionado</b>, que pode evitar ou minimizar os danos.</p>
      <p><b>Comer menos carne</b>, especialmente de ruminantes como bovinos e ovinos, pode reduzir as emissões de CO<sub>2</sub> e N<sub>2</sub>O, conservar água doce e diminuir a dependência de antibióticos e hormônios de crescimento. Rações melhores e a agricultura de precisão também podem reduzir os impactos. O tamanho desses benefícios depende dos métodos de produção e de como a terra que deixa de ser usada para o gado passa a ser manejada.</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "Pastejo contínuo e rotacionado",
  },
  {
    kicker: '5.8', title: "Impactos da sobrepesca", sub: "pescar peixes mais rápido do que eles se reproduzem",
    body: `
      <p class="lede">A sobrepesca tornou algumas espécies de peixes extremamente raras. Isso diminui a biodiversidade dos sistemas aquáticos e prejudica as pessoas que dependem da pesca para se alimentar e ter renda.</p>
      <p><b>Quanto se pode pescar?</b> Uma população de peixes se recompõe mais rápido quando está em cerca de metade da capacidade de suporte. A maior captura que ela consegue sustentar ano após ano é seu <b>rendimento máximo sustentável</b> (RMS). Para um crescimento logístico com taxa <i>r</i> e capacidade de suporte <i>K</i>:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>A figura</b> (uma pescaria hipotética). A frota captura ${FI.H} mil toneladas por ano, mais do que as ${M.MSY} que o estoque consegue repor. O estoque diminui, o que retarda ainda mais sua recomposição, e ele entra em colapso: no ano ${Math.round(M.BAN)} cai para ${FI.low} mil toneladas, um décimo de sua capacidade, e a pesca é interrompida. Sob a moratória, esse estoque se recupera em cerca de ${Math.round(FI.years - M.BAN)} anos.</p>
      <p>Os colapsos reais costumam demorar mais para se curar. O Canadá fechou a pesca do bacalhau do norte ao largo da Terra Nova em 1992, deixando dezenas de milhares de pessoas sem trabalho; décadas depois, o bacalhau continua muito abaixo de seus números anteriores.</p>
      <p><b>Mais danos.</b> A <b>captura acidental</b>, os peixes indesejados, tartarugas, golfinhos e aves marinhas apanhados nas redes, é morta e devolvida ao mar. As redes de arrasto de fundo raspam o habitat do leito marinho. À medida que os grandes peixes predadores são pescados até se esgotarem, as frotas passam a pescar espécies menores, mais baixas na teia alimentar.</p>
      <p><b>Soluções</b> incluem limites de captura abaixo do RMS, áreas marinhas protegidas onde a pesca é proibida e petrechos que deixam a captura acidental escapar.</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "Uma pescaria em colapso",
  },
  {
    kicker: '5.9', title: "Impactos da mineração", sub: "estéril, minérios de baixo teor e drenagem ácida",
    body: `
      <p class="lede">À medida que os minérios mais acessíveis se esgotam, a mineração passa a explorar minérios de teor mais baixo. Alcançá-los exige mais energia, água e escavação, e por isso gera mais resíduos e poluição.</p>
      <p><b>Teor do minério.</b> Com um teor de ${pct(M.ORE.gradeOld)} de metal, ${M.rockPer(M.ORE.gradeOld)} toneladas de minério dão uma tonelada de metal; com ${F(100 * M.ORE.grade, 1)}%, são necessárias ${M.rockPer(M.ORE.grade)} toneladas, quatro vezes mais rocha para escavar, triturar e descartar, sem contar o estéril que fica acima dele.</p>
      <p><b>A mineração a céu aberto</b> remove grandes quantidades de solo e rocha, o <b>estéril</b>, para chegar ao minério abaixo. Na <b>mineração em faixas</b>, o método da figura, escava-se uma faixa longa por vez e seu estéril é lançado na cava deixada pela faixa anterior. Ela remove a vegetação, e por isso a terra se erode com facilidade. A <b>remoção do topo de montanhas</b> explode o cume de uma montanha para chegar às camadas de carvão e despeja a rocha nos vales abaixo. As minas de <b>cava aberta</b> escavam uma cava cada vez mais larga.</p>
      <p><b>A mineração subterrânea</b> alcança minérios profundos por poços e túneis. Perturba menos terra, mas é mais cara e mais perigosa para os mineiros: desabamentos, explosões de metano e doenças pulmonares causadas pela poeira.</p>
      <p><b>Resíduos.</b> Os <b>rejeitos</b> são a rocha triturada que sobra depois de extraído o minério; a <b>escória</b> é o que resta após a fundição. A chuva que passa por rochas expostas e pelo material removido que contém minerais sulfetados forma ácido sulfúrico, que dissolve metais: é a <b>drenagem ácida de mina</b> (vermelho), que pode deixar os riachos ácidos e tóxicos demais para a vida.</p>
      <p><b>A recuperação</b> restaura a terra minerada: as cavas são aterradas, o terreno é reaplainado, a camada superficial do solo é devolvida e a área é replantada.</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "Uma mina em faixas",
  },
  {
    kicker: '5.10', title: "Impactos da urbanização", sub: "água, carbono e expansão urbana",
    body: `
      <p class="lede">A urbanização muda a terra e os ciclos que passam por ela: pode esgotar recursos, perturba o ciclo da água e acrescenta carbono à atmosfera.</p>
      <p><b>Intrusão salina.</b> Perto da costa, a água subterrânea doce flutua sobre a água do mar, mais densa. Como a água do mar tem ${G.rhoS} g/cm³ e a água doce ${G.rhoF}, a água doce chega a uma profundidade ${Math.round(M.GH_RATIO)} vezes maior abaixo do nível do mar do que a altura do lençol freático acima dele (<i>h</i>, a altura do lençol freático; <i>d</i>, a profundidade da água salgada):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>A figura.</b> O poço de uma cidade capta água a ${G.wellDepth} m abaixo do nível do mar. Enquanto o lençol freático no poço está ${F(wellTable(G.hHi), 1)} m acima do nível do mar, a água doce chega a ${Math.round(M.iface(G.well, G.hHi))} m de profundidade. Conforme o bombeamento o baixa para ${F(wellTable(G.hLo), 1)} m, a água salgada sobe até ${Math.round(M.iface(G.well, G.hLo))} m e o poço a puxa (vermelho). A cada metro que o lençol freático desce, a água salgada sobe ${Math.round(M.GH_RATIO)} m.</p>
      <p><b>As superfícies impermeáveis</b>, superfícies construídas pelo ser humano, como ruas, edifícios, calçadas e estacionamentos, não deixam a água chegar ao solo. Menos chuva reabastece a água subterrânea, e mais escoa, mais rápido, de modo que as enchentes sobem mais (5.13).</p>
      <p><b>Carbono.</b> Pela queima de combustíveis fósseis e pelos aterros, que liberam metano, a urbanização aumenta o CO<sub>2</sub> e outros gases de efeito estufa na atmosfera.</p>
      <p><b>A expansão urbana</b> é o deslocamento da população de cidades densas para subúrbios de baixa densidade que avançam sobre a zona rural. Ela substitui terras agrícolas e habitats, e os longos trajetos de carro queimam mais combustível.</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "Intrusão salina sob uma cidade",
  },
  {
    kicker: '5.11', title: "Pegadas ecológicas", sub: "a terra e a água necessárias para sustentar um modo de vida",
    body: `
      <p class="lede">Uma <b>pegada ecológica</b> compara os recursos que um indivíduo ou uma sociedade demanda, e os resíduos que produz, com o que o ambiente consegue fornecer.</p>
      <p>Ela é medida como a área de terra e água biologicamente produtivas necessária, em <b>hectares globais</b> (hectares de produtividade média mundial): terra cultivada para alimentos e fibras, pastagens, florestas para madeira, áreas de pesca, terra sob edifícios e estradas e a floresta que seria necessária para absorver o CO<sub>2</sub> da queima de combustíveis fósseis. A <b>biocapacidade</b> é a área que realmente está disponível.</p>
      <p><b>A figura.</b> A pegada média mundial é de cerca de ${FT.per} hectares globais por pessoa; a biocapacidade é de cerca de ${FT.bio}. Assim, a humanidade usa</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>A diferença é coberta esgotando estoques: sobrepescando, cortando florestas mais rápido do que elas se regeneram e deixando o CO<sub>2</sub> se acumular no ar. No anel, a renovação do ano se esgota no dia ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)}, no fim de julho (Dia da Sobrecarga da Terra; a Global Footprint Network o fixou em 1 de agosto em 2024).</p>
      <p>A maior parte, cerca de ${pct(FT.carbon)}, é carbono. A <b>pegada de carbono</b> conta apenas as emissões de gases de efeito estufa, em toneladas de CO<sub>2</sub> equivalente. As pegadas diferem muito: uma pessoa de um país de renda alta costuma ter uma pegada várias vezes maior que a de uma pessoa de um país de renda baixa.</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "Pegada e biocapacidade",
  },
  {
    kicker: '5.12', title: "Introdução à sustentabilidade", sub: "usar os recursos sem esgotá-los",
    body: `
      <p class="lede"><b>Sustentabilidade</b> significa pessoas vivendo na Terra e usando seus recursos sem esgotá-los para as gerações futuras.</p>
      <p><b>O rendimento sustentável</b> é a quantidade de um recurso renovável que pode ser retirada sem reduzir a oferta disponível: não mais do que se regenera. Os peixes de um lago, a madeira de uma floresta, a água de um aquífero são, cada um, um estoque, abastecido pela regeneração ou pela recarga e esvaziado pelo que retiramos.</p>
      <p><b>A figura</b> (hipotética). O estoque se regenera em ${Y.R} unidades por ano (azul). A colheita (vermelho) oscila entre ${Y.R * (1 - Y.swing)} e ${Y.R * (1 + Y.swing)} por ano. Enquanto a colheita está acima de ${Y.R}, o estoque cai, de ${Y.L0} para ${Math.round(M.stock(Y.run / 2))}; enquanto está abaixo, o estoque se recompõe. Na média do ciclo, a colheita é igual à regeneração, e por isso o estoque dura. Retire mais de ${Y.R} todo ano e ele cai sem parar.</p>
      <p>(Para um estoque vivo, a própria regeneração depende do tamanho do estoque: o rendimento máximo sustentável do 5.8 é a maior colheita que uma população de peixes consegue repor.)</p>
      <p><b>Os indicadores ambientais</b> mostram se estamos num caminho sustentável:</p>
      <table class="data">
        <tr><th>indicador</th><th>o que mostra</th></tr>
        <tr><td>diversidade biológica</td><td>diversidade genética, de espécies e de ecossistemas, e taxas de extinção</td></tr>
        <tr><td>produção de alimentos</td><td>se a terra, a água e o solo conseguem continuar alimentando uma população crescente</td></tr>
        <tr><td>temperatura e CO<sub>2</sub></td><td>temperatura média global da superfície e concentração atmosférica de CO<sub>2</sub></td></tr>
        <tr><td>população humana</td><td>quantas pessoas os recursos precisam sustentar</td></tr>
        <tr><td>esgotamento de recursos</td><td>com que rapidez estoques como combustíveis fósseis, minerais, florestas e aquíferos são consumidos</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "Um estoque e seus fluxos",
  },
  {
    kicker: '5.13', title: "Métodos para reduzir o escoamento urbano", sub: "deixar a chuva se infiltrar onde cai",
    body: `
      <p class="lede">Pavimentar uma paisagem transforma a chuva que se infiltraria em escoamento. Mais água chega aos riachos, mais rápido, carregando óleo, metais, fertilizante e lixo, e menos água recarrega o lençol subterrâneo.</p>
      <table class="data">
        <tr><th>solo</th><th>evapo&shy;transpiração</th><th>escoamento</th><th>infiltração rasa</th><th>infiltração profunda</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(Parcelas típicas da precipitação, segundo o Federal Interagency Stream Restoration Working Group dos EUA, 1998.) Da cobertura natural a uma cidade quase toda pavimentada, o escoamento sobe de ${M.COVER[0].run}% para ${M.COVER[3].run}%, ${F(M.COVER[3].run / M.COVER[0].run, 1)} vezes mais, e a infiltração cai de ${M.COVER[0].shallow + M.COVER[0].deep}% para ${M.COVER[3].shallow + M.COVER[3].deep}%. Na figura, cada gota representa 5% da chuva.</p>
      <p><b>Como aumentar a infiltração.</b></p>
      <ul>
        <li><b>Pavimento permeável</b>, asfalto, concreto ou blocos porosos que deixam a água passar para o solo abaixo.</li>
        <li><b>Plantar árvores</b> e outra vegetação, cujas raízes abrem o solo e cujas folhas interceptam a chuva e a transpiram; jardins de chuva e telhados verdes fazem o mesmo em pequena escala.</li>
        <li><b>Mais transporte público</b>, para que sejam necessárias menos ruas e estacionamentos.</li>
        <li><b>Construir para cima, não para os lados</b>: edifícios mais altos abrigam mais pessoas em menos terra pavimentada.</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "Para onde vai a chuva",
  },
  {
    kicker: '5.14', title: "Manejo integrado de pragas", sub: "muitos métodos, e os produtos químicos por último",
    body: `
      <p class="lede">O <b>manejo integrado de pragas (MIP)</b> combina métodos para controlar com eficácia as espécies-praga, minimizando a perturbação do ambiente.</p>
      <p><b>Os métodos.</b> O <b>controle biológico</b>, que libera predadores, parasitas ou doenças naturais da praga. O <b>cultivo consorciado</b>, que cultiva duas ou mais culturas juntas para que a praga encontre menos de seu hospedeiro e a cultura extra abrigue predadores. A <b>rotação de culturas</b>, que muda a cultura a cada estação para que as pragas dependentes de uma só cultura desapareçam. E o monitoramento: os agricultores inspecionam seus campos e só agem quando a praga atinge um <b>limiar de ação</b>, o nível em que o dano custaria mais que o controle. Os pesticidas ficam como último recurso, usados em quantidades pequenas e direcionadas.</p>
      <p><b>A figura</b> (hipotética). Os pulgões se multiplicam numa lavoura. Deixados sozinhos, chegariam a ${I.K} por planta (curva cinza). A inspeção os encontra no limiar de ${I.thr} no dia ${Math.round(M.T_THR)}; joaninhas (azul) são soltas, e os pulgões diminuem para ${Math.round(M.aphids(I.days))} por planta até o dia ${I.days}, sem nenhum inseticida pulverizado.</p>
      <p><b>Benefícios.</b> O MIP reduz os riscos que os pesticidas trazem à vida selvagem, ao abastecimento de água e à saúde humana, e retarda a evolução da resistência (5.6), já que menos pragas são expostas a cada produto químico.</p>
      <p><b>Desvantagens.</b> Pode ser complexo e caro: exige conhecimento de cada praga, tempo gasto no monitoramento e paciência enquanto os predadores trabalham.</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "Pulgões e seus predadores",
  },
  {
    kicker: '5.15', title: "Agricultura sustentável", sub: "preservar o solo e sua fertilidade",
    body: `
      <p class="lede">A agricultura sustentável produz alimentos sem degradar o solo, a água e a biodiversidade dos quais dependem as colheitas futuras. Sua primeira tarefa é a <b>conservação do solo</b>: a camada superficial leva séculos para se formar e pode se perder em poucas tempestades.</p>
      <table class="data">
        <tr><th>método</th><th>como protege o solo</th></tr>
        <tr><td>aração em curvas de nível</td><td>fileiras aradas atravessando a encosta, ao longo de suas curvas de nível, de modo que cada sulco retém a água em vez de conduzi-la morro abaixo</td></tr>
        <tr><td>terraceamento</td><td>degraus nivelados talhados numa encosta íngreme: a água para em cada degrau e se infiltra</td></tr>
        <tr><td>quebra-ventos</td><td>fileiras de árvores que reduzem a velocidade do vento sobre um campo, para que menos solo seja levado</td></tr>
        <tr><td>culturas perenes</td><td>plantas que vivem por anos, de modo que suas raízes seguram o solo e ele não é arado a cada estação</td></tr>
        <tr><td>plantio direto</td><td>sementes plantadas através dos restos do ano anterior, que cobrem e protegem o chão</td></tr>
        <tr><td>cultivo em faixas</td><td>uma cultura em fileiras alternada com uma cultura de cobertura de crescimento denso, que retém o que é levado da faixa descoberta</td></tr>
      </table>
      <p><b>A figura.</b> A mesma tempestade em duas encostas. Fileiras que descem em linha reta morro abaixo transformam cada sulco num canal, e o solo (vermelho) é lavado até embaixo; os terraços retêm a água em cada degrau.</p>
      <p><b>Fertilidade do solo.</b> A <b>rotação de culturas</b> alterna as culturas para que nenhum nutriente seja esgotado ano após ano; as leguminosas na rotação acrescentam nitrogênio por meio das bactérias de seus nódulos radiculares. A <b>adubação verde</b> é uma cultura de cobertura arada de volta no solo para acrescentar matéria orgânica e nutrientes. O <b>calcário</b> (carbonato de cálcio) neutraliza o solo ácido, de modo que os nutrientes ficam disponíveis para as culturas.</p>
      <p><b>O pastejo rotacionado</b> move o gado regularmente entre pastos, de modo que nenhuma área sofra sobrepastejo (5.7).</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "Terraços e fileiras morro abaixo",
  },
  {
    kicker: '5.16', title: "Aquicultura", sub: "criar peixes e mariscos em recintos",
    body: `
      <p class="lede">A <b>aquicultura</b> é o cultivo de peixes, mariscos e plantas aquáticas em tanques, viveiros ou tanques-rede. Em ${M.AQUA.year}, ela produziu ${pct(M.AQUA.share)} dos animais aquáticos do mundo, mais do que a captura selvagem pela primeira vez (FAO, 2024).</p>
      <p><b>Por que se expandiu.</b> É muito eficiente na produção de alimentos, precisa de áreas pequenas de água e usa pouco combustível em comparação com as frotas pesqueiras. Também pode aliviar a pressão sobre estoques selvagens sobrepescados.</p>
      <p><b>Seus problemas.</b></p>
      <ul>
        <li><b>Resíduos.</b> Ração não consumida, excrementos e medicamentos saem dos tanques abertos (vermelho), acrescentando nutrientes que podem causar eutrofização; as águas residuais da aquicultura podem contaminar a água ao redor.</li>
        <li><b>Fugas.</b> Os peixes de criação que escapam podem competir ou se reproduzir com os peixes selvagens, enfraquecendo as adaptações da população selvagem.</li>
        <li><b>Doenças.</b> Peixes mantidos em alta densidade pegam doenças e parasitas com mais frequência, e estes podem se espalhar para os peixes selvagens que passam por perto (azul).</li>
      </ul>
      <p>Espécies carnívoras, como o salmão, também são alimentadas com farinha de peixe feita de peixes capturados na natureza. Tanques fechados que tratam e recirculam a água evitam a maioria desses problemas, a um custo mais alto.</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "Um tanque-rede em uma baía",
  },
  {
    kicker: '5.17', title: "Silvicultura sustentável", sub: "cortar uma floresta sem perdê-la",
    body: `
      <p class="lede">As florestas podem ser exploradas de forma sustentável: retirando não mais madeira do que volta a crescer e protegendo o solo, a água e a vida selvagem que delas dependem.</p>
      <p><b>A silvicultura ecologicamente sustentável</b> mantém a floresta de pé. No <b>corte seletivo</b>, apenas algumas árvores, em geral as maduras, são retiradas, poucas de cada vez, de modo que o dossel, as raízes e o habitat permaneçam. Faixas de árvores não cortadas são deixadas ao longo dos riachos.</p>
      <p><b>A figura</b> (hipotética). Um povoamento de ${M.STAND.n} árvores de idades variadas. Cada árvore é cortada quando amadurece (vermelho) e uma muda é plantada no lugar; como as idades estão distribuídas por igual, poucas árvores são cortadas de cada vez e a floresta nunca desaparece.</p>
      <p><b>O reflorestamento</b> replanta árvores onde a floresta foi cortada ou queimada. Usar e comprar <b>produtos de madeira reciclada</b> reduz a demanda por madeira nova.</p>
      <p><b>Patógenos e insetos</b> são controlados com o manejo integrado de pragas (5.14) e retirando as árvores afetadas antes que o surto se espalhe.</p>
      <p><b>As queimadas controladas</b> acendem pequenos fogos em condições controladas para eliminar as folhas mortas, os galhos e o mato que se acumulam no chão da floresta. Com menos combustível, os incêndios naturais são menos frequentes e menos severos; muitas florestas, e algumas espécies, dependem do fogo para se renovar.</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "Corte seletivo",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `Um pasto comum: ninguém é dono dele e qualquer um dos ${H.herders} pastores pode usá-lo.`, facts: s => [["vacas agora", `${n(s)}`]] },
  grass: { text: "O capim. Mais vacas o dividem, então cada uma recebe menos e dá menos leite; a figura o desenha mais baixo conforme o rebanho cresce.", facts: s => [["leite por vaca", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `Até ${M.BEST} vacas, acrescentar uma ainda aumenta o leite total do pasto.`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `Vacas além de ${M.BEST}: cada uma compensa para o pastor que a acrescenta, mas custa aos outros mais leite do que rende. Acrescentar só deixa de compensar em ${M.STOP}.`, facts: s => [["vacas adicionais", `${Math.max(0, n(s) - M.BEST)}`], ["para o pastor que acrescenta uma", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["para o pasto como um todo", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "Cinco pastores, cada um decidindo sozinho. Ninguém pode impedir outro de acrescentar uma vaca.", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `Leite total em função do número de vacas: n × ${H.v0}(1 − n/${H.max}). Atinge o máximo com ${M.BEST} vacas.`, facts: s => [['cows', `${n(s)}`], ["leite total", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "Uma encosta florestada descendo até um riacho.", facts: () => [] },
  stream: { text: "O riacho abaixo. O sedimento do corte raso o deixa turvo e, sem sombra, sua água esquenta.", facts: () => [] },
  forest: { text: "Floresta intacta. As raízes seguram o solo, as folhas e a serrapilheira amortecem a chuva e o dossel sombreia o chão.", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "O bloco de corte raso: todas as árvores derrubadas de uma vez. Só restam os tocos para segurar o solo até crescerem novas árvores.", facts: s => [["árvores em pé", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "Chuva. Na floresta ela é interceptada e se infiltra; no solo nu, escoa.", facts: () => [] },
  erosion: { text: "Solo lavado do bloco desmatado, até o riacho.", facts: () => [] },
  // 5.3
  cereal: { text: "Produtividade mundial de cereais, toneladas de grãos por hectare (aproximada, FAO).", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "Um campo de trigo: os talos continuam iguais e as espigas são desenhadas em proporção ao rendimento.", facts: () => [] },
  heads: { text: "Grão. As variedades de alta produtividade põem mais de cada planta no grão, desde que haja água e fertilizante.", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "O que as altas produtividades exigem: irrigação, fertilizante sintético, pesticidas e máquinas movidas a combustível fóssil.", facts: () => [] },
  // 5.4
  groundwater: { text: "A água subterrânea sob os campos. O nitrato lixiviado a polui, e os poços a captam para beber.", facts: () => [] },
  ditch: { text: "Uma vala de drenagem: o escoamento leva solo e nutrientes dos campos até os riachos.", facts: () => [] },
  tilled: { text: "Um campo arado: revolvido, solto e nu entre as culturas, de modo que a chuva solta seu solo e o leva embora.", facts: () => [] },
  notill: { text: "Um campo de plantio direto: sementes plantadas através dos restos do ano anterior, que protegem o solo da chuva e retêm a água.", facts: () => [] },
  rain2: { text: "A mesma chuva nos dois campos.", facts: () => [] },
  soilloss: { text: "Solo superficial arrastado: muito do campo arado, pouco do coberto.", facts: () => [] },
  nitrate: { text: "Nitrogênio do fertilizante. A cultura absorve cerca de metade; o nitrato, solúvel e não retido pelo solo, é lixiviado em direção à água subterrânea.", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["absorvido", `${M.N_UPTAKE} kg/ha`], ["lixiviado ou arrastado", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `Irrigação ${m.name}: ${m.how}. Cada gota ou chega às raízes (azul) ou se perde por evaporação e escoamento (vermelho); a barra ao fundo mostra as proporções.`, facts: () => [['lost', `about ${pct(m.lost)}`], [`para entregar ${k(NEED)} m³ às raízes`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "Uma lavoura pulverizada com o mesmo inseticida a cada geração.", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "Insetos sem a característica de resistência. A pulverização mata quase todos.", facts: () => [["sobrevivem a uma pulverização", pct(R.sS)]] },
  resistant: { text: "Insetos com uma característica de resistência herdável. A maioria sobrevive à pulverização, se reproduz e transmite a característica.", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["parcela resistente", `${F(100 * M.pGen(g), 1)}%`], ["sobrevivem a uma pulverização", pct(R.sR)]]; } },
  boom: { text: "A barra de pulverização passa uma vez a cada geração.", facts: () => [] },
  share: { text: "A parcela da população que é resistente, geração por geração.", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "Uma operação concentrada de alimentação animal: animais confinados em alta densidade e alimentados com grãos e soja.", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "Ração de grãos e soja, cultivada em terras agrícolas em outro lugar e trazida de fora.", facts: () => [] },
  cafoherd: { text: "O rebanho confinado. Barato de criar por animal, mas o esterco se acumula num só lugar e os antibióticos costumam ser dados de forma rotineira.", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "Uma lagoa de esterco. Se vaza ou transborda, nitrogênio, fósforo e bactérias chegam à água.", facts: () => [] },
  stream2: { text: "Um riacho abaixo dos dois sistemas.", facts: () => [] },
  manure: { text: "Escoamento de esterco do CAFO: nutrientes que causam eutrofização e bactérias.", facts: () => [] },
  pasture2: { text: "Uma pastagem: muito mais terra para os mesmos animais. O esterco se espalha à medida que cai e alimenta o solo.", facts: () => [] },
  freerange: { text: "O mesmo rebanho criado em pastagem, comendo capim ou forragem durante a maior parte da vida.", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "Um pasto usado sem descanso por mais animais do que o capim consegue repor.", facts: s => [["capim restante", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "O rebanho mantido no único pasto e depois retirado para que ele se recupere.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "O solo nu e pisoteado é levado pelo vento e pela água. Em regiões secas, é assim que o sobrepastejo leva à desertificação.", facts: () => [] },
  paddocks: { text: "Quatro piquetes pastejados em sequência: cada um é pastejado por um quarto do ciclo e descansa por três quartos.", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["rebanho no piquete", `${M.padHerd(u) + 1}`], ["capim, piquete mais baixo", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "O mesmo número de animais, movido antes que eles deixem qualquer piquete sem capim.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `O estoque de peixes, em mil toneladas. Sua recomposição é ${FI.r}N(1 − N/${k(FI.K)}): mais rápida na metade da capacidade de suporte.`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} mil t`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} mil t/ano`]]; } },
  catch: { text: `A captura: ${FI.H} mil toneladas por ano, acima do rendimento máximo sustentável, até que o estoque entre em colapso e a pesca seja interrompida.`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} mil t/ano`]] },
  msy: { text: "O rendimento máximo sustentável: a maior captura que o estoque consegue repor a cada ano.", facts: () => [['MSY', `${M.MSY} mil t/ano`], ["em um estoque de", `${FI.K / 2} mil t`]] },
  sea: { text: "A área de pesca. Cada peixe desenhado representa 25 mil toneladas de estoque.", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} mil t`]] },
  fleet: { text: "A frota. Suas redes de arrasto também capturam espécies indesejadas (captura acidental) e raspam o leito marinho.", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "não: moratória"]] },
  // 5.9
  bedrock: { text: "A rocha sob a camada, deixada no lugar.", facts: () => [] },
  overburden: { text: "Estéril: o solo e a rocha acima da camada. O de cada faixa é lançado na cava da faixa anterior e, depois, tudo é aterrado quando a terra é recuperada.", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `A camada de minério: ${F(100 * M.ORE.grade, 1)}% de metal, então é preciso extrair ${M.rockPer(M.ORE.grade)} toneladas de minério para cada tonelada de metal.`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["minério por tonelada de metal", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "Drenagem ácida de mina: a chuva que atravessa rocha fragmentada e rejeitos com sulfetos forma ácido sulfúrico, que leva metais para o riacho.", facts: () => [] },
  // 5.10
  sea2: { text: "O mar: água salgada, mais densa que a doce.", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `Água salgada no aquífero, sob a doce. Seu topo fica ${Math.round(M.GH_RATIO)} vezes mais fundo abaixo do nível do mar do que o lençol freático se eleva acima dele.`, facts: s => [["profundidade no poço", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "Água subterrânea doce, uma lente que flutua sobre a água salgada, reabastecida pela chuva que se infiltra.", facts: s => [["lençol freático no poço", `${F(wellTable(gh(s)), 2)} m acima do nível do mar`]] },
  city: { text: "A cidade: telhados e pavimento mandam a chuva para o mar como escoamento superficial, em vez de para o aquífero.", facts: () => [] },
  well: { text: `Um poço urbano com filtro a ${G.wellDepth} m abaixo do nível do mar. O bombeamento rebaixa o lençol freático, e a água salgada sobe em direção a ele.`, facts: s => [["água retirada", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["fica salgada quando o lençol freático cai abaixo de", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "A pegada ecológica média do mundo: a terra e a água produtivas necessárias para suprir uma pessoa e absorver seus resíduos.", facts: () => [['footprint', `${FT.per} gha por pessoa`]] },
  carbon: { text: "A parte de carbono da pegada: a floresta que seria necessária para absorver o CO₂ dos combustíveis fósseis.", facts: () => [['share', pct(FT.carbon)], ['area', `${F(FT.per * FT.carbon, 1)} gha por pessoa`]] },
  biocap: { text: "Biocapacidade: a terra e a água produtivas realmente disponíveis por pessoa.", facts: () => [['biocapacity', `${FT.bio} gha por pessoa`]] },
  earths: { text: "Pegada ÷ biocapacidade: quantas Terras seriam necessárias para renovar o que as pessoas usam.", facts: () => [["Terras", F(M.EARTHS, 2)]] },
  year: { text: "Um ano. A Terra renova os recursos de um ano por volta do dia 211; o resto do ano consome os estoques.", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["sobrecarga a partir do dia", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "Um estoque renovável: peixes de um lago, madeira de uma floresta, água de um aquífero.", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "O que volta a crescer ou se recarrega a cada ano: o rendimento sustentável.", facts: () => [['regrowth', `${Y.R} por ano`]] },
  harvest: { text: "A colheita. Acima da regeneração, o estoque cai; abaixo dela, o estoque se reabastece.", facts: s => [['harvest', `${Math.round(M.harvest(s.c))} por ano`], ['regrowth', `${Y.R} por ano`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `Solo com ${c.name}. Da chuva que cai sobre ele, ${c.run}% escoa pela superfície.`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "Água devolvida ao ar por evaporação e pela transpiração das plantas."),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "Escoamento superficial: água que corre pela superfície até bueiros e riachos, levando poluentes consigo."),
      plate(`shallow${i}`, "infiltração rasa", c.shallow, "Água que se infiltra no solo superior, onde as raízes a absorvem ou ela escoa devagar para os riachos."),
      plate(`deep${i}`, "infiltração profunda", c.deep, "Água que se infiltra até recarregar as águas subterrâneas."),
    ];
  })),
  // 5.14
  nocontrol: { text: `Pulgões sem nenhum controle: crescem até a planta não suportar mais, ${I.K} por planta.`, facts: () => [["capacidade de suporte", `${I.K} por planta`]] },
  threshold: { text: "O limiar de ação: o número a partir do qual o dano custaria mais do que o controle. Abaixo dele, o MIP deixa as pragas em paz.", facts: () => [['threshold', `${I.thr} por planta`]] },
  ipmcurve: { text: "Pulgões sob MIP: monitorados até atingirem o limiar e, então, controlados por predadores.", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `${Math.round(M.aphids(d))} por planta`]]; } },
  plant: { text: "Uma planta cultivada, vistoriada em busca de pragas. Cada ponto vermelho vale 10 pulgões.", facts: s => [['aphids', `${Math.round(M.aphids(ipmDay(s)))} por planta`]] },
  aphids: { text: "Os pulgões sugam a seiva da planta e espalham vírus vegetais.", facts: s => [["por planta", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "Joaninhas, predadoras naturais dos pulgões, liberadas como controle biológico quando o limiar é atingido.", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "ainda não"]] },
  // 5.15
  terraces: { text: "Terraços: degraus nivelados ao longo da encosta. A chuva para em cada um e se infiltra.", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "Fileiras aradas em linha reta pela encosta abaixo. Cada sulco vira um canal, e a água nele ganha velocidade e leva solo.", facts: () => [] },
  washoff: { text: "Solo carregado pelos sulcos, acumulando-se no pé da encosta e chegando aos riachos.", facts: () => [] },
  rain3: { text: "A mesma tempestade nas duas encostas.", facts: () => [] },
  // 5.16
  bay: { text: "Uma baía costeira: a água entra e sai livremente do tanque-rede.", facts: () => [] },
  pen: { text: "Um tanque-rede aberto. Água, resíduos e doenças atravessam a rede.", facts: () => [] },
  farmed: { text: "Peixes de cultivo em alta densidade: eficientes de alimentar, mas doenças e parasitas se espalham com facilidade entre eles.", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "Resíduos do tanque-rede: ração não comida, fezes e medicamentos levados pela correnteza.", facts: () => [] },
  escapee: { text: "Um peixe de cultivo que escapou. Ele pode competir por alimento e locais de desova, cruzar com peixes selvagens e transmitir doenças a eles.", facts: () => [] },
  wild: { text: "Peixes selvagens da baía, fora do tanque-rede.", facts: () => [] },
  // 5.17
  floor: { text: "O chão da floresta. Com a maioria das árvores de pé, o solo continua coberto e preso.", facts: () => [] },
  stand2: { text: "Um talhão de idades variadas. Cada árvore é cortada na maturidade e substituída por uma muda.", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "Árvores selecionadas para corte: só as maduras, algumas por vez, de modo que a floresta nunca é desmatada.", facts: s => [["marcadas agora", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "Folhas mortas, galhos e mato no chão: combustível para um incêndio.", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "Uma queima controlada: um fogo pequeno, provocado em condições controladas, para eliminar o combustível antes que um incêndio florestal o encontre.", facts: () => [] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Poluição aquática e terrestre", sub: "o que liberamos, para onde vai, o que faz",
    body: `
      <p class="lede">Poluição é qualquer substância ou energia liberada por pessoas que prejudica os seres vivos ou os lugares onde vivem. Este capítulo a segue até a água e a terra, depois até as teias alimentares e até nós.</p>
      <p>A pirâmide da figura é uma cadeia alimentar modelo em um lago. O fitoplâncton carrega ${ppm(0)} ppm (partes por milhão) de uma toxina persistente. Cada nível acima tem um décimo da massa viva, mas retém quase toda a toxina que ingere. Neste modelo, a concentração aumenta ${M.FACTOR} vezes a cada etapa, chegando a ${ppm(3)} ppm nas aves piscívoras do topo.</p>
      <p>O capítulo começa com a origem da poluição e o que ela faz com rios, áreas úmidas, lagos e costas. Depois passa para as substâncias químicas que agem como hormônios, persistem por décadas ou se concentram ao longo das cadeias alimentares. Em seguida vêm os resíduos que produzimos e como os tratamos: aterros, reciclagem, estações de esgoto. Termina com a forma de medir a toxicidade e com o modo como a poluição e os patógenos afetam a saúde humana.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "Uma toxina subindo na cadeia alimentar",
  },
  {
    kicker: '8.1', title: "Fontes de poluição", sub: "pontuais e difusas",
    body: `
      <p class="lede">Um poluente chega à água ou ao solo de um lugar que se pode apontar ou de muitos lugares espalhados pela paisagem.</p>
      <p>Uma <b>fonte pontual</b> é uma única fonte identificável: o tubo de descarga de uma fábrica, o ponto de lançamento de uma estação de tratamento de esgoto, uma chaminé. Na figura é a pluma vermelha, toda ela saindo de um só tubo.</p>
      <p>Uma <b>fonte difusa</b> é dispersa: a poluição vem de uma área ampla, sem um único lugar por onde entre. A chuva arrasta fertilizante, esterco e pesticidas dos campos agrícolas, e óleo, sal de estrada, dejetos de animais e lixo das ruas e dos gramados. O solo exposto de uma obra é levado como sedimento. Na figura, o escoamento azul infiltra-se ao longo de todos os campos.</p>
      <p><b>Por que importa.</b> Uma fonte pontual é fácil de encontrar, medir e regular. Pela Lei da Água Limpa dos EUA (Clean Water Act, 1972), quem descarrega de uma fonte pontual em águas superficiais precisa de uma licença que limita o que pode ser lançado. A poluição difusa é mais difícil de rastrear e controlar, por isso hoje é a maior causa de rios e lagos poluídos nos EUA. Ela é reduzida mudando o uso da terra: faixas de vegetação ao longo dos riachos, menos fertilizante, plantas de cobertura e pavimento permeável.</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "Fontes pontuais e difusas",
  },
  {
    kicker: '8.2', title: "Impactos humanos sobre os ecossistemas", sub: "tolerância, petróleo, sedimentos, metais e a queda do oxigênio",
    body: `
      <p class="lede">Todo organismo tem uma <b>faixa de tolerância</b> a um poluente. Fora de sua faixa ótima, ele sofre estresse: cresce menos e se reproduz menos, e além de seus limites morre.</p>
      <p>A <b>curva de queda do oxigênio</b> traça o oxigênio dissolvido (OD) em função da distância abaixo de uma fonte de resíduos orgânicos, como um lançamento de esgoto. Os micróbios que decompõem o resíduo consomem oxigênio; sua <b>demanda bioquímica de oxigênio</b> (DBO) é o oxigênio que vão consumir. Abaixo do ponto de lançamento, o oxigênio é consumido mais rápido do que o ar consegue repô-lo, e o OD cai. À medida que o resíduo se esgota, o oxigênio que se dissolve do ar volta a vencer e o rio se recupera.</p>
      <p><b>A figura</b> é um rio modelo. No ponto de lançamento, a DBO salta para ${S.L0} mg/L. O oxigênio chega ao mínimo de ${F(M.SAG_MIN)} mg/L cerca de ${Math.round(M.SAG_XC)} km rio abaixo e fica abaixo de ${M.FISH_MIN} mg/L, nível em que muitos peixes sofrem estresse, de cerca de ${Math.round(M.SAG_LOW[0])} km a ${Math.round(M.SAG_LOW[1])} km. Os peixes saem ou morrem nesse trecho; vermes tolerantes e bactérias prosperam.</p>
      <p><b>Outros impactos.</b></p>
      <ul>
        <li>Os <b>recifes de coral</b> são danificados pelo aquecimento do oceano, pelo escoamento de sedimentos e por práticas de pesca destrutivas.</li>
        <li>Os <b>derramamentos de petróleo</b>, como o da Deepwater Horizon (Golfo do México, 2010), matam organismos marinhos com hidrocarbonetos tóxicos e cobrindo as penas das aves e o pelo dos mamíferos. O petróleo que chega à praia prejudica a pesca e o turismo.</li>
        <li>As <b>zonas mortas</b> são áreas do oceano com pouco oxigênio causadas pela poluição por nutrientes (8.5).</li>
        <li>Os <b>metais pesados</b> da mineração, da indústria e da queima de combustíveis fósseis podem chegar à água subterrânea e à água potável. A queima de carvão libera <b>mercúrio</b>, que se deposita na água.</li>
        <li>O <b>lixo</b> na água sufoca e bloqueia o intestino dos animais e leva substâncias tóxicas para as cadeias alimentares.</li>
        <li>O <b>sedimento</b> turva a água, reduzindo a luz que chega aos produtores e escondendo as presas de predadores que caçam pela visão. Ao se depositar, pode sufocar ovos de peixes.</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "A curva de queda do oxigênio",
  },
  {
    kicker: '8.3', title: "Disruptores endócrinos", sub: "substâncias que se passam por hormônios",
    body: `
      <p class="lede">O sistema endócrino controla o crescimento, o desenvolvimento e a reprodução com hormônios: sinais químicos que agem sobre células com receptores correspondentes. Um <b>disruptor endócrino</b> é uma substância química que interfere nesse sistema.</p>
      <p><b>A figura.</b> Uma célula responde a um hormônio (azul) apenas quando o hormônio se liga a um de seus receptores; o receptor ligado ativa genes. Um <b>imitador</b> (vermelho) tem uma forma parecida o bastante para se ligar ao mesmo receptor, então ativa a resposta quando o corpo não a pediu. Outros disruptores <b>bloqueiam</b> um receptor, de modo que o hormônio verdadeiro não consegue agir, ou alteram quanto hormônio o corpo produz ou degrada.</p>
      <p><b>Efeitos.</b> Como os hormônios orientam o desenvolvimento, pequenas doses na hora errada podem ter grandes efeitos. Os disruptores endócrinos estão ligados a defeitos de nascença, distúrbios do desenvolvimento e desequilíbrios sexuais em peixes e outros animais selvagens: já foram encontrados peixes machos com óvulos nos testículos rio abaixo de lançamentos de esgoto e do escoamento agrícola.</p>
      <p>Os <b>exemplos</b> incluem o herbicida atrazina, o inseticida DDT, os PCBs, o bisfenol A (BPA) em alguns plásticos, os ftalatos que amolecem plásticos e o estrogênio sintético das pílulas anticoncepcionais, que atravessa o tratamento de esgoto e chega aos rios.</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "Um hormônio e seu imitador",
  },
  {
    kicker: '8.4', title: "Impactos humanos sobre áreas úmidas e manguezais", sub: "os serviços que drenamos",
    body: `
      <p class="lede">As áreas úmidas são terras saturadas de água por pelo menos parte do ano: brejos, pântanos, turfeiras. Os manguezais são árvores tolerantes ao sal que formam florestas ao longo de costas tropicais.</p>
      <p><b>Serviços ecossistêmicos.</b> As áreas úmidas purificam a água: plantas e sedimentos retêm poluentes e nutrientes e desaceleram a água para que o sedimento se deposite. Elas armazenam a água de enchentes e a liberam devagar, recarregam a água subterrânea e fornecem habitat e berçários para peixes, aves e invertebrados. Os manguezais protegem as costas da ressaca de tempestades e da erosão, e suas raízes entrelaçadas abrigam peixes jovens.</p>
      <p><b>A figura.</b> Uma onda de tempestade atravessa ${M.WAVE.belt} m de floresta de mangue. As raízes escora arrastam a água em movimento, e a onda chega à margem com ${pct(M.WAVE.keep)} de sua altura neste modelo. As reduções medidas ao longo de ${M.WAVE.belt} m de mangue vão de cerca de 13% a 66%.</p>
      <p><b>Ameaças.</b> As áreas úmidas e os manguezais são drenados e aterrados para empreendimentos comerciais e fazendas, desmatados para criação de camarão, inundados ou privados de água por represas e degradados pela pesca excessiva e por poluentes do escoamento agrícola e da indústria.</p>
      <p><b>Perdas.</b> Os 48 estados contíguos dos EUA tinham cerca de ${W.before} milhões de acres de áreas úmidas na década de 1780 e cerca de ${W.after} milhões na década de 1980:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "Manguezais amortecendo uma onda de tempestade",
  },
  {
    kicker: '8.5', title: "Eutrofização", sub: "alimento demais na água",
    body: `
      <p class="lede">A eutrofização é o enriquecimento da água com nutrientes, principalmente nitrogênio e fósforo, o que alimenta um crescimento descontrolado de algas e depois deixa a água sem oxigênio.</p>
      <p><b>A sequência</b>, conforme a figura percorre um ano:</p>
      <ol>
        <li>O escoamento leva nitrato e fosfato de fertilizante, esterco (inclusive de confinamentos) e esgoto para a água.</li>
        <li>As algas, já sem o limite dos nutrientes, florescem. A floração faz sombra nas plantas enraizadas abaixo, que morrem.</li>
        <li>As algas morrem e afundam. As bactérias as decompõem por respiração aeróbia, consumindo o oxigênio dissolvido.</li>
        <li>A água profunda fica <b>hipóxica</b> (abaixo de ${M.EUTRO.hypoxic} mg/L de oxigênio). Os peixes saem ou morrem; animais que não conseguem se mover, como os mariscos, morrem. No modelo, a água do fundo cai de ${M.EUTRO.DOtop} para ${F(M.EUTRO.DOlow)} mg/L.</li>
        <li>No outono, o resfriamento e as tempestades misturam a água e o oxigênio volta, até a primavera seguinte.</li>
      </ol>
      <p>A água <b>oligotrófica</b> é pobre em nutrientes e rica em oxigênio, e muitas vezes clara e funda. A água <b>eutrófica</b> é rica em nutrientes, turva de algas e pobre em oxigênio em profundidade. Os lagos se tornam eutróficos naturalmente ao longo de séculos; a poluição humana por nutrientes (<b>eutrofização cultural</b>) faz isso em anos.</p>
      <p><b>Zonas mortas.</b> Os nutrientes levados pelo rio Mississippi formam uma zona morta no Golfo do México todo verão. Em 2017 ela media ${k(G.y2017)} milhas quadradas, cerca de ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km², a maior já registrada; a meta fixada por uma força-tarefa federal e estadual é de ${k(G.goal)} milhas quadradas.</p>
      <p><b>Soluções:</b> menos fertilizante e aplicado em melhor época, faixas de vegetação e áreas úmidas restauradas que retêm nutrientes, esterco manejado e estações de esgoto que removem nitrogênio e fósforo (8.11).</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "Um lago ao longo de um ano",
  },
  {
    kicker: '8.6', title: "Poluição térmica", sub: "calor como poluente",
    body: `
      <p class="lede">A poluição térmica é o calor lançado na água, elevando sua temperatura o bastante para prejudicar os organismos que vivem nela.</p>
      <p>Usinas e fábricas captam água de rios, lagos e do mar para resfriar seus equipamentos e depois a devolvem mais quente. Remover árvores que dão sombra a um riacho e o escoamento de pavimento quente também aquecem a água.</p>
      <p><b>A água quente guarda menos oxigênio.</b> A figura traça o máximo de oxigênio que a água doce pode guardar em cada temperatura:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>A água a ${M.THERMAL.up} °C a montante de uma usina pode guardar ${F(M.doSat(M.THERMAL.up))} mg/L; a água a ${M.THERMAL.out} °C abaixo de seu ponto de lançamento pode guardar apenas ${F(M.doSat(M.THERMAL.out))} mg/L, ${F(M.DROP)} mg/L a menos.</p>
      <p>Ao mesmo tempo, a água mais quente aumenta a taxa metabólica de peixes e outros ectotérmicos, de modo que eles precisam de mais oxigênio justamente quando há menos disponível. Uma mudança súbita de temperatura pode matar de imediato: o <b>choque térmico</b>.</p>
      <p><b>Soluções.</b> Torres de resfriamento e lagoas de resfriamento deixam a água perder calor para o ar antes de ser devolvida.</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "Solubilidade do oxigênio e temperatura",
  },
  {
    kicker: '8.7', title: "Poluentes orgânicos persistentes", sub: "POPs: feitos para durar, e duram",
    body: `
      <p class="lede">Os poluentes orgânicos persistentes (POPs) são substâncias sintéticas à base de carbono que não se decompõem com facilidade no ambiente.</p>
      <p><b>O que faz um POP.</b></p>
      <ul>
        <li><b>Persistentes:</b> resistem à decomposição pela luz, por reações químicas e por micróbios, e duram anos ou décadas.</li>
        <li><b>Lipossolúveis:</b> dissolvem-se em gorduras e óleos em vez de água, por isso são armazenados nos tecidos gordurosos dos animais em vez de excretados e se acumulam nas teias alimentares (8.8).</li>
        <li><b>Móveis:</b> viajam longas distâncias pelo vento e pela água.</li>
      </ul>
      <p><b>A figura.</b> Alguns POPs evaporam em lugares quentes, são levados pelo vento e se condensam onde é mais frio. Evaporam de novo, saltam de novo e por fim chegam a regiões frias onde já não evaporam. É por isso que os POPs se acumulam no Ártico, longe de onde foram usados, na gordura de focas, baleias e ursos-polares e nas pessoas que os comem.</p>
      <p><b>Exemplos:</b> o pesticida DDT; os PCBs, antes usados em equipamentos elétricos; e as dioxinas, subprodutos da queima de alguns resíduos. Os POPs estão ligados a câncer, danos aos sistemas nervoso e imunológico e disrupção endócrina (8.3).</p>
      <p>A <b>Convenção de Estocolmo</b> (${M.STOCKHOLM.signed}, em vigor desde ${M.STOCKHOLM.force}) proíbe ou restringe os POPs no mundo todo. Começou com ${M.STOCKHOLM.first} e acrescentou outros desde então. O DDT ainda é permitido para pulverização em ambientes fechados contra mosquitos da malária onde nada mais funciona.</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "Poluentes persistentes saltando até o Ártico",
  },
  {
    kicker: '8.8', title: "Bioacumulação e biomagnificação", sub: "concentrações que se multiplicam ao longo de uma cadeia alimentar",
    body: `
      <p class="lede">A <b>bioacumulação</b> é o acúmulo de uma substância em um organismo ao longo de sua vida, quando ele a absorve mais rápido do que a elimina. A <b>biomagnificação</b> é o aumento da concentração de um nível trófico para o seguinte.</p>
      <p>Ambas exigem uma substância persistente e lipossolúvel, como os POPs de 8.7 e o metilmercúrio. Um organismo a armazena na gordura. Um predador come muitas presas ao longo da vida e fica com a toxina de todas, mas a maior parte da energia desse alimento se perde como calor (a regra dos 10%). Assim, a toxina acaba em muito menos massa corporal, e sua concentração sobe.</p>
      <p><b>A figura</b> (números hipotéticos). Cada cubo tem um décimo do volume do que está abaixo, mas contém a mesma quantidade de toxina (vermelho), então a concentração se multiplica por ${M.FACTOR} a cada nível:</p>
      <table class="data">
        <tr><th>nível</th><th>toxina (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>Dados reais.</b> Em um estuário de Long Island na década de 1960, o DDT estava em cerca de ${M.WOODWELL.water} ppm na água e ${M.WOODWELL.plankton} ppm no plâncton, e chegou a dezenas de ppm em aves que comem peixes, como os corvos-marinhos e os mergansos.</p>
      <p><b>Efeitos.</b> O DDT deixou as cascas dos ovos de águias-de-cabeça-branca, águias-pescadoras, falcões-peregrinos e pelicanos-marrons tão finas que se quebravam sob os pais, e suas populações despencaram. Depois que os EUA proibiram o DDT em 1972, elas se recuperaram. O mercúrio também sofre biomagnificação, então peixes predadores grandes e longevos, como o peixe-espada, o tubarão e a cavala-real, carregam mais, e recomenda-se que gestantes os evitem.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "Uma pirâmide de biomagnificação",
  },
  {
    kicker: '8.9', title: "Descarte de resíduos sólidos", sub: "aterros, incineradores e o que vaza deles",
    body: `
      <p class="lede">Os resíduos sólidos urbanos (RSU) são o lixo de casas, escolas e empresas: papel, comida, restos de jardim, plásticos, metais, vidro. Em 2018, os EUA geraram ${M.MSW_TOTAL} milhões de toneladas, cerca de ${F(M.LB_PER_DAY)} libras por pessoa por dia, e ${pct(mst("Aterrado") / M.MSW_TOTAL)} delas foram para aterros.</p>
      <p>Um <b>aterro sanitário</b> (a figura) é construído para manter seus resíduos longe da água e do ar:</p>
      <ul>
        <li>uma <b>manta</b> de fundo de argila compactada e uma lona plástica, para que o líquido não chegue à água subterrânea;</li>
        <li>um <b>sistema de coleta de chorume</b> com tubos em brita. O <b>chorume</b> é a chuva e o líquido que se infiltram nos resíduos e carregam seus contaminantes. Ele é bombeado e tratado;</li>
        <li><b>células</b> de resíduos compactados, cobertas com solo todo dia contra o mau cheiro, as pragas e o lixo levado pelo vento;</li>
        <li><b>poços de gás</b> que coletam o <b>metano</b>, produzido por bactérias que decompõem o resíduo sem oxigênio. O metano é um gás de efeito estufa potente e pode explodir; capturado, é queimado ou usado para gerar eletricidade;</li>
        <li>uma <b>cobertura</b> de argila e solo quando o aterro está cheio.</li>
      </ul>
      <p><b>Problemas.</b> Uma manta pode vazar e deixar o chorume chegar à água subterrânea. O resíduo enterrado se decompõe muito devagar porque é seco e falta oxigênio: jornais desenterrados de aterros antigos ainda podem ser lidos. Os aterros costumam ser instalados perto de comunidades de baixa renda.</p>
      <p>A <b>incineração</b> queima o resíduo, reduzindo seu volume em cerca de 80 a 90 por cento e produzindo calor que pode gerar eletricidade. Ela libera poluentes do ar e deixa cinzas tóxicas que precisam, elas mesmas, ir para um aterro.</p>
      <p>O <b>lixo eletrônico</b> (celulares e computadores velhos) contém chumbo, cádmio e mercúrio, que podem ser lixiviados em aterros. O plástico que chega ao mar se acumula em giros oceânicos como a Grande Mancha de Lixo do Pacífico.</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "Um aterro sanitário em corte",
  },
  {
    kicker: '8.10', title: "Métodos de redução de resíduos", sub: "reduzir, reutilizar, reciclar, compostar",
    body: `
      <p class="lede">O melhor resíduo é o que nunca é produzido. A ordem de preferência é <b>reduzir</b>, depois <b>reutilizar</b>, depois <b>reciclar</b>.</p>
      <p><b>Reduzir</b> significa usar menos: menos embalagem, produtos mais duráveis, comprar só o necessário. <b>Reutilizar</b> significa usar algo de novo como está, como uma garrafa retornável. Ambos economizam a energia e os materiais de fazer algo novo.</p>
      <p>A <b>reciclagem</b> transforma resíduos em matéria-prima para novos produtos. Ela economiza recursos e energia: o alumínio reciclado usa cerca de ${pct(M.ALUMINUM_SAVED)} menos energia que o alumínio feito do minério. Mas coletar, separar e reprocessar também gasta energia, os materiais reciclados costumam ter qualidade menor, e a reciclagem só funciona onde há mercado para o material.</p>
      <p>A <b>compostagem</b> deixa micróbios decomporem restos de comida e de jardim com oxigênio, gerando um condicionador de solo em vez de metano de aterro. Restos de comida e de jardim juntos são cerca de um terço dos RSU dos EUA.</p>
      <p>O <b>lixo eletrônico</b> pode ser desmontado para recuperar ouro, cobre e outros metais e para manter metais pesados fora dos aterros.</p>
      <p><b>A figura.</b> Para onde foram os RSU dos EUA em 2018 (milhões de toneladas):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>total</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>Mitigação de aterros.</b> O metano dos aterros pode ser capturado e queimado para gerar eletricidade, e aterros encerrados, depois de cobertos, podem virar parques e campos de golfe.</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "Para onde foi o lixo dos EUA em 2018",
  },
  {
    kicker: '8.11', title: "Tratamento de esgoto", sub: "primário, secundário, terciário",
    body: `
      <p class="lede">O tratamento de esgoto remove sólidos, matéria orgânica, nutrientes e patógenos das águas residuais antes de devolvê-las a um rio, lago ou ao mar.</p>
      <ol>
        <li>O <b>tratamento primário</b> é físico. Uma grade retém objetos grandes; depois a água fica em um tanque onde os sólidos afundam como <b>lodo</b> e a gordura flutua e é retirada.</li>
        <li>O <b>tratamento secundário</b> é biológico. Ar é bombeado através da água, e bactérias aeróbias comem a matéria orgânica dissolvida. Depois as bactérias se depositam em um segundo tanque.</li>
        <li>O <b>tratamento terciário</b> usa processos ecológicos ou químicos, como áreas úmidas construídas ou produtos químicos, para remover o que resta, sobretudo nitrogênio e fósforo, que causariam eutrofização.</li>
        <li>A <b>desinfecção</b> com cloro, luz ultravioleta ou ozônio mata os patógenos antes de a água ser liberada.</li>
      </ol>
      <p><b>A figura</b> acompanha a DBO (8.2) da água em uma estação típica: ${M.RAW_BOD} mg/L bruta, ${st('primary')} mg/L após a sedimentação primária e ${st('secondary')} mg/L após o tratamento secundário. A remoção é</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>As estações dos EUA precisam atingir pelo menos o tratamento secundário: uma DBO média mensal de no máximo ${M.SEC_STD.bod} mg/L e remoção de pelo menos ${pct(M.SEC_STD.removal)}.</p>
      <p>O <b>lodo</b> é digerido por bactérias, o que produz metano que pode abastecer a estação. Depois é levado a um aterro, queimado ou espalhado nos campos como fertilizante se for limpo o bastante. <b>Problemas:</b> com chuva forte, cidades mais antigas cujos esgotos também levam águas pluviais transbordam e mandam esgoto bruto para os rios. O tratamento não remove todos os medicamentos e outras substâncias químicas.</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "Uma estação de tratamento de esgoto",
  },
  {
    kicker: '8.12', title: "Dose letal 50% (DL50)", sub: "a dose que mata metade",
    body: `
      <p class="lede">A DL50 é a dose de uma substância química que mata 50% de uma população de teste. É a medida padrão da toxicidade aguda de uma substância.</p>
      <p>Ela é dada por quilograma de massa corporal, geralmente em miligramas por quilograma (mg/kg), para poder ser comparada entre animais de tamanhos diferentes. <b>Quanto menor a DL50, mais tóxica</b> a substância: menos dela mata.</p>
      <p><b>A figura</b> (um pesticida hipotético). Cinco grupos de ${T.n} ratos recebem doses de ${T.doses[0]} a ${k(T.doses[T.doses.length - 1])} mg/kg, e as mortes são contadas após 14 dias:</p>
      <table class="data">
        <tr><th>dose (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>mortes</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>% mortos</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>Metade dos ratos morre com ${M.LD50_TEST} mg/kg: a DL50.</p>
      <p><b>Algumas DL50 orais em ratos:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>Escala.</b> Para um animal de 70 kg com a mesma sensibilidade, a DL50 da cafeína seria</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>Aplicar resultados de animais a pessoas é incerto, pois as espécies diferem em como absorvem e decompõem as substâncias. A ética proíbe esses testes em humanos, então os toxicologistas recorrem a testes em animais, culturas de células e dados de exposições acidentais.</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "Um teste de DL50",
  },
  {
    kicker: '8.13', title: "Curva dose-resposta", sub: "como o efeito cresce com a dose",
    body: `
      <p class="lede">Uma curva dose-resposta descreve o efeito de uma substância química sobre um organismo, ou a taxa de mortalidade em uma população, à medida que a dose aumenta.</p>
      <p>Traçada contra o logaritmo da dose, a curva tem forma de S. Em doses baixas nenhum efeito pode ser medido; a dose em que um efeito aparece pela primeira vez é o <b>limiar</b>. A resposta então sobe abruptamente e se estabiliza quando quase todos respondem.</p>
      <p><b>Lendo a figura</b> (um medicamento hipotético):</p>
      <ul>
        <li>a <b>DE50</b> (dose efetiva 50%) é a dose em que metade da população apresenta o efeito desejado: ${D.ED50} mg/kg (azul);</li>
        <li>a <b>DL50</b> é onde metade morre: ${D.LD50} mg/kg (vermelho);</li>
        <li>abaixo de cerca de ${Math.round(M.LETHAL_1)} mg/kg, menos de 1% morre: o limiar letal.</li>
      </ul>
      <p>Quanto maior a distância entre as duas curvas, mais seguro o medicamento. Uma medida é o índice terapêutico:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>A DL50 mede a toxicidade <b>aguda</b>, de uma única dose grande. Os efeitos <b>crônicos</b>, de pequenas doses por muito tempo, como câncer ou danos a órgãos, exigem outros estudos.</p>
      <p>Os dados de dose-resposta também definem limites seguros. Os reguladores encontram a maior dose sem efeito observado em animais e a dividem por fatores de segurança, muitas vezes 100, para levar em conta as diferenças entre espécies e entre pessoas.</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "Curvas dose-resposta",
  },
  {
    kicker: '8.14', title: "Poluição e saúde humana", sub: "exposição, causa e efeito",
    body: `
      <p class="lede">Pode ser difícil estabelecer uma relação de causa e efeito entre um poluente e um problema de saúde humana, porque as pessoas ficam expostas a muitas substâncias químicas e poluentes ao mesmo tempo.</p>
      <p><b>Por que é difícil.</b> Os efeitos podem surgir décadas após a exposição. Dieta, tabagismo, genes e renda também afetam a saúde. Duas substâncias juntas podem fazer mais mal do que a soma de cada uma sozinha (<b>sinergismo</b>). E experimentos que expõem pessoas de propósito são antiéticos, então os cientistas recorrem à <b>epidemiologia</b>: comparar a saúde de grupos com maior e menor exposição.</p>
      <p><b>Vias de exposição</b> (a figura): inalada (vermelho), ingerida na água e nos alimentos (azul) e absorvida pela pele (cinza).</p>
      <ul>
        <li>A <b>disenteria</b>, uma infecção intestinal que causa diarreia grave, é causada por esgoto sem tratamento em riachos e rios.</li>
        <li>O <b>mesotelioma</b>, um câncer do revestimento dos pulmões e do tórax, é causado principalmente pela inalação de fibras de <b>amianto</b>, antes usado em isolamento e materiais de construção.</li>
        <li>O <b>ozônio troposférico</b>, do smog fotoquímico, irrita as vias aéreas, reduz a função pulmonar e agrava a asma.</li>
        <li>O <b>chumbo</b> danifica o sistema nervoso, sobretudo em crianças. Em Flint, Michigan, uma troca da fonte de água em 2014 corroeu canos antigos de chumbo.</li>
        <li>O <b>mercúrio</b> de uma fábrica de produtos químicos envenenou pessoas que comeram peixes da baía de Minamata, no Japão, na década de 1950.</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "Vias de exposição",
  },
  {
    kicker: '8.15', title: "Patógenos e doenças infecciosas", sub: "causas vivas e como elas viajam",
    body: `
      <p class="lede">Um patógeno é um organismo ou vírus que causa doença. Os patógenos se adaptam para aproveitar novas oportunidades de infectar e se espalhar pelas populações humanas.</p>
      <p><b>Onde se espalham.</b> Patógenos específicos podem ocorrer em muitos ambientes, seja qual for a aparência das condições sanitárias. Áreas pobres e de baixa renda costumam não ter descarte seguro de resíduos e ter água potável contaminada, o que ajuda as doenças infecciosas a se espalharem. À medida que zonas climáticas quentes, de tipo tropical, se expandem para o norte e para o sul com a mudança climática, as doenças transmitidas por <b>vetores</b>, como os mosquitos, se espalham com elas.</p>
      <p><b>A figura.</b> A malária é causada por um parasita, o <i>Plasmodium</i>, levado de pessoa a pessoa por mosquitos <i>Anopheles</i>. Um mosquito que pica uma pessoa infectada capta parasitas e os passa adiante na picada seguinte. Em 2022 houve cerca de ${Math.round(M.MALARIA.cases / 1e6)} milhões de casos e ${k(M.MALARIA.deaths)} mortes, ${pct(M.MALARIA.africa)} dos casos na África, a maioria na África subsaariana.</p>
      <table class="data">
        <tr><th>doença</th><th>causa</th><th>como se espalha</th></tr>
        <tr><td>Peste</td><td>bactéria</td><td>picadas de pulgas infectadas; contato com fluidos ou tecidos infectados</td></tr>
        <tr><td>Tuberculose</td><td>bactéria</td><td>expelida pela tosse no ar; ataca os pulmões</td></tr>
        <tr><td>Malária</td><td>parasita</td><td>picadas de mosquitos infectados</td></tr>
        <tr><td>Vírus do Nilo Ocidental</td><td>vírus</td><td>picadas de mosquitos infectados</td></tr>
        <tr><td>SARS</td><td>vírus</td><td>gotículas inaladas no ar; uma forma de pneumonia</td></tr>
        <tr><td>MERS</td><td>vírus</td><td>de animais (camelos) para humanos; respiratória</td></tr>
        <tr><td>Zika</td><td>vírus</td><td>picadas de mosquitos infectados; também contato sexual</td></tr>
        <tr><td>Cólera</td><td>bactéria</td><td>água contaminada com esgoto</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "Um mosquito transmissor de malária",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "O rio leva rio abaixo tudo o que entra nele, então a poluição de um lugar afeta todos os lugares abaixo.", facts: () => [] },
  banks: { text: "A terra de cada lado: uma fábrica na margem oposta, campos agrícolas na margem próxima.", facts: () => [] },
  factory: { text: "Uma fábrica que usa água em seus processos. O que ela despeja sai por um único tubo.", facts: () => [] },
  pipe: { text: "Uma fonte pontual: um lugar identificável por onde a poluição entra. Fácil de amostrar e, pela Clean Water Act, precisa de uma licença que limita o que pode ser lançado.", facts: () => [] },
  fields: { text: "Fertilizante, esterco e pesticidas espalhados por todo um campo. Nenhum ponto único os leva ao rio.", facts: () => [] },
  plume: { text: "A descarga do tubo, espalhando-se e diluindo-se enquanto desce o rio.", facts: () => [] },
  runoff: { text: "Uma fonte difusa: a chuva arrasta poluentes de uma área ampla, que entram no rio ao longo de toda a margem.", facts: () => [] },
  // 8.2
  docurve: { text: "Oxigênio dissolvido rio abaixo do ponto de lançamento. Ele cai onde os micróbios consomem oxigênio mais rápido do que ele se dissolve do ar, depois se recupera.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${F(M.SAG_MIN)} mg/L a ${Math.round(M.SAG_XC)} km`]]; } },
  bodcurve: { text: "Demanda bioquímica de oxigênio: o oxigênio que os micróbios vão usar para decompor o resíduo. É máxima no ponto de lançamento e cai à medida que o resíduo é consumido.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "O lançamento de esgoto, uma fonte pontual. A montante o rio é limpo; abaixo dele a DBO salta.", facts: () => [["DBO a montante", `${S.Lup} mg/L`], ["DBO após a mistura", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L: abaixo desse valor, muitos peixes sofrem estresse. A queda mantém o rio abaixo dele por dezenas de quilômetros.`, facts: () => [["abaixo da linha", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "Uma célula-alvo. Só as células com receptores para um hormônio respondem a ele.", facts: s => [['receptors', `${M.ENDO.receptors}`], ["ligado agora", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "Um receptor que segura seu hormônio liga ou desliga certos genes aqui.", facts: () => [] },
  receptors: { text: "Cada receptor se encaixa em uma forma de molécula. Um imitador com forma parecida o bastante com a do hormônio também se encaixa.", facts: s => [["segurando hormônio", `${bn(s).hormone}`], ["segurando imitador", `${bn(s).mimic}`]] },
  hormone: { text: "O hormônio natural, produzido pelo corpo nas quantidades certas na hora certa.", facts: () => [] },
  mimic: { text: "Um disruptor endócrino agindo como imitador: liga-se ao receptor e ativa a resposta quando o corpo não a pediu.", facts: s => [["ligado agora", `${bn(s).mimic}`]] },
  signal: { text: "A resposta: genes ativados. Os hormônios orientam o crescimento, o desenvolvimento e a reprodução, então um sinal falso na hora errada pode causar defeitos de nascença ou alterar o desenvolvimento sexual.", facts: () => [] },
  // 8.4
  shore: { text: "Casas e fazendas atrás da costa, protegidas pelos manguezais das ondas de tempestade e da erosão.", facts: () => [] },
  sea: { text: "Água costeira rasa.", facts: () => [] },
  mangroves: { text: "Manguezais: árvores tolerantes ao sal. Além de proteger a costa, retêm sedimentos, filtram poluentes e abrigam peixes jovens.", facts: () => [["largura da floresta", `${M.WAVE.belt} m`]] },
  roots: { text: "As raízes escora arqueiam-se até a lama. Seu emaranhado arrasta a água em movimento, tirando energia das ondas.", facts: () => [] },
  wave: { text: `Uma onda de tempestade. Neste modelo, ela perde altura de forma constante dentro da floresta e chega com ${pct(M.WAVE.keep)} de sua altura após ${M.WAVE.belt} m.`, facts: s => { const w = wv(s); return [["para dentro da floresta", w.d < 0 ? "ainda no mar" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "Um lago: água de superfície iluminada em cima, água profunda e fria embaixo, que só recebe oxigênio pela mistura.", facts: s => [["oxigênio do fundo", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "Terra agrícola adubada. A chuva de primavera arrasta nitrato e fosfato para o lago.", facts: () => [] },
  nutrients: { text: "Nitrato e fosfato. Em geral escassos na água, limitam quanta alga pode crescer; adicionados, deixam-na florescer.", facts: () => [] },
  algae: { text: "A floração de algas. Ela faz sombra nas plantas abaixo e, quando morre, alimenta os decompositores que esgotam o oxigênio.", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "As algas mortas afundam. As bactérias que as decompõem usam oxigênio na respiração aeróbia, mais rápido do que a mistura consegue repô-lo na água profunda.", facts: () => [] },
  oxygen: { text: `Oxigênio dissolvido. Abaixo de ${M.EUTRO.hypoxic} mg/L a água é hipóxica e a maioria dos animais não consegue viver nela.`, facts: s => [["água do fundo", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "Os peixes sobem para sair da água hipóxica se conseguem; os que ficam presos morrem, causando mortandade de peixes.", facts: () => [] },
  // 8.6
  sat: { text: "O máximo de oxigênio que a água doce ao nível do mar pode guardar, em função da temperatura. A água mais quente guarda menos.", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "A água do rio, aquecida pela água de resfriamento de uma usina.", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["pode guardar", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "O aquecimento também acelera o metabolismo dos peixes, então eles precisam de mais oxigênio justamente quando a água guarda menos.", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "A superfície da Terra, dos trópicos quentes ao Ártico frio.", facts: () => [] },
  ice: { text: "O Ártico: frio demais para as substâncias evaporarem de novo, então elas ficam e entram na teia alimentar.", facts: () => [] },
  wind: { text: "Os ventos levam as substâncias evaporadas para longe de onde foram usadas.", facts: () => [] },
  popmol: { text: "Um poluente orgânico persistente. Resiste à decomposição, dissolve-se na gordura e viaja pelo vento e pela água.", facts: () => [["Convenção de Estocolmo", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "A toxina: persistente e lipossolúvel, então é armazenada em vez de excretada e sobe junto com o alimento.", facts: () => [["fator por nível", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `um décimo da biomassa do nível abaixo, contendo a toxina de tudo o que comeu.` : "os produtores, absorvendo a toxina da água."}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× a dos produtores", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "Cada nível come o que está abaixo. Cerca de 90% da energia do alimento se perde como calor, mas quase toda a toxina é retida.", facts: () => [] },
  // 8.9
  groundwater: { text: "O aquífero sob o aterro. Manter o chorume longe dele é a função das mantas.", facts: () => [] },
  clayliner: { text: "Argila compactada: a água passa por ela muito devagar.", facts: () => [] },
  plastic: { text: "Uma lona plástica sobre a argila. Juntas formam uma barreira; se rasga, o chorume pode chegar à água subterrânea.", facts: () => [] },
  leachpipes: { text: "Tubos perfurados em brita coletam o chorume do fundo do aterro, para ser bombeado e tratado.", facts: () => [] },
  cells: { text: "O resíduo é espalhado, compactado e coberto com solo todos os dias, em células.", facts: () => [["aterrados, EUA, 2018", `${mst("Aterrado")} milhões de toneladas`]] },
  cap: { text: "Quando o aterro está cheio, uma cobertura de argila, uma manta impermeável e solo mantêm a chuva do lado de fora, e planta-se grama por cima.", facts: () => [] },
  wells: { text: "Poços de gás captam o gás do aterro, cerca de metade metano, para ser queimado em tochas ou usado para gerar eletricidade.", facts: () => [] },
  methane: { text: "Metano, de bactérias que decompõem o lixo sem oxigênio. Um gás de efeito estufa, e explosivo.", facts: () => [] },
  leachate: { text: "Chorume: chuva e líquido que escorrem pelo lixo e arrastam contaminantes pelo caminho.", facts: () => [] },
  // 8.10
  landfillbar: { text: "Aterrado: metade de todos os resíduos sólidos urbanos dos EUA em 2018.", facts: () => [['tons', `${mst("Aterrado")} million`], ['share', `${F(100 * mst("Aterrado") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "Fora dos aterros: reciclado, queimado com recuperação de energia, compostado ou tratado de outras formas, como alimentação de animais.", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} milhões de toneladas`]) },
  // 8.11
  sewer: { text: "Esgoto bruto de casas e empresas: água que carrega dejetos humanos, restos de comida, sabão e areia.", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "Uma grade retém panos, plásticos e gravetos. Em seguida, a areia se deposita.", facts: () => [] },
  primary: { text: "Tratamento primário: com a água lenta, os sólidos afundam como lodo e a gordura flutua e é retirada.", facts: () => [["DBO depois", `${st('primary')} mg/L`]] },
  aeration: { text: "Tratamento secundário: o ar borbulhado na água alimenta bactérias aeróbias, que consomem a matéria orgânica dissolvida.", facts: () => [["DBO depois", `${st('aeration')} mg/L`]] },
  secondary: { text: "As bactérias se depositam como lodo; parte volta ao tanque de aeração para mantê-lo abastecido.", facts: () => [["DBO depois", `${st('secondary')} mg/L`]] },
  disinfect: { text: "O tratamento terciário remove nitrogênio e fósforo; depois, cloro, luz UV ou ozônio matam os patógenos.", facts: () => [] },
  effluent: { text: "A água tratada volta ao rio.", facts: () => [["DBO removida", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "Matéria orgânica na água, atraída para a sua DBO: diminui um pouco na decantação e, depois, a maior parte é consumida pelas bactérias.", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "Os sólidos se depositam como lodo, que é digerido e depois aterrado, queimado ou espalhado nos campos.", facts: () => [] },
  air: { text: "Ar bombeado: oxigênio para as bactérias aeróbias.", facts: () => [] },
  // 8.12
  rats: { text: `Cinco grupos de ${T.n} ratos, uma dose para cada.`, facts: () => [['groups', `${T.doses.length}`], ["ratos por grupo", `${T.n}`]] },
  deaths: { text: "Mortes em cada grupo, contadas após 14 dias.", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "Porcentagem de mortos em cada grupo.", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "Uma curva suave em forma de S ajustada aos pontos. Em relação ao logaritmo da dose, ela é simétrica em torno da DL50.", facts: () => [] },
  ldmark: { text: "Siga de 50% até a curva e desça até a dose: a DL50.", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "A parcela da população que apresenta o efeito pretendido, em função da dose.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "A parcela da população morta, em função da dose.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "O limiar letal: abaixo dessa dose, as mortes são poucas demais para medir.", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "Uma pessoa exposta a muitas substâncias ao mesmo tempo, e é por isso que causas isoladas são difíceis de provar.", facts: () => [] },
  lungs: { text: "Partículas finas, ozônio e fibras de amianto chegam fundo aos pulmões.", facts: () => [] },
  gut: { text: "Água e alimentos ingeridos levam patógenos, chumbo e mercúrio para o corpo.", facts: () => [] },
  inhaled: { text: "Inalados: material particulado, ozônio troposférico, fibras de amianto, radônio.", facts: () => [] },
  swallowed: { text: "Ingeridos: patógenos em água contaminada por esgoto (disenteria, cólera), chumbo de canos antigos, mercúrio em peixes.", facts: () => [] },
  dermal: { text: "Absorvidos pela pele: alguns solventes e pesticidas.", facts: () => [] },
  // 8.15
  personA: { text: "Pessoa A. Quando infectada, os parasitas se multiplicam no sangue.", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "Pessoa B, infectada pela próxima picada do mosquito.", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "Plasmodium, o parasita da malária. Precisa dos dois hospedeiros: desenvolve-se no mosquito e se multiplica no sangue humano.", facts: () => [["casos, 2022", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["mortes, 2022", k(M.MALARIA.deaths)]] },
  mosquito: { text: "Um mosquito Anopheles: o vetor. Climas mais quentes permitem que esses mosquitos vivam mais longe do equador e em altitudes maiores.", facts: () => [] },
};

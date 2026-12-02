// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Sistemas da Terra e recursos", sub: "a rocha, o solo, o ar e a água que moldam onde a vida pode existir",
    body: `
      <p class="lede">A superfície da Terra é moldada por sistemas que movem matéria e energia: placas que carregam continentes, solo que se forma e é levado pela água, o ar girando em grandes células, a água escoando por bacias hidrográficas e a luz solar chegando com um ângulo que muda.</p>
      <p>O globo da figura mostra um deles. A luz solar aquece mais o equador, então o ar quente sobe ali, flui para os polos nas alturas e desce perto de 30°; a rotação da Terra transforma o ar que volta pela superfície nos ventos alísios (azul). Três células assim em cada hemisfério decidem onde chove e onde ficam os desertos.</p>
      <p>O capítulo começa na Terra sólida, com a tectônica de placas e o solo que se forma sobre ela, sobe pelas camadas da atmosfera e seus ventos, acompanha a água pelas bacias hidrográficas e termina com os padrões de clima que esses sistemas produzem: as estações do ano, as sombras de chuva e as oscilações de El Niño e La Niña.</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "As células de circulação da Terra",
  },
  {
    kicker: '4.1', title: "Tectônica de placas", sub: "onde as placas se encontram: dorsais, fossas, falhas",
    body: `
      <p class="lede">A casca externa rígida da Terra, a <b>litosfera</b>, é dividida em placas que se movem alguns centímetros por ano sobre a <b>astenosfera</b> quente e de fluxo lento que está abaixo, impulsionadas pela convecção no manto e pela tração das placas que afundam.</p>
      <p>O que acontece no limite entre placas depende de como as duas placas se movem.</p>
      <table class="data">
        <tr><th>limite</th><th>movimento</th><th>o que se forma</th></tr>
        <tr><td>divergente</td><td>se afastam</td><td>dorsais mesoceânicas e expansão do assoalho oceânico, vales de rifte; vulcões, terremotos</td></tr>
        <tr><td>convergente</td><td>se aproximam</td><td>zonas de subducção com fossas e vulcões, arcos de ilhas ou cadeias de montanhas</td></tr>
        <tr><td>transformante</td><td>deslizam lado a lado</td><td>falhas e terremotos, como a Falha de San Andreas</td></tr>
      </table>
      <p><b>A figura.</b> Na <b>dorsal mesoceânica</b> (à esquerda), as placas se afastam e o magma (vermelho) sobe para preencher o espaço, formando novo assoalho oceânico. À medida que a rocha esfria, ela registra o campo magnético da Terra, que se inverteu muitas vezes, então o assoalho oceânico apresenta <b>faixas magnéticas</b> correspondentes dos dois lados da dorsal. À direita, a placa oceânica densa encontra um continente espesso e leve e afunda sob ele: a <b>subducção</b>. Uma <b>fossa</b> oceânica profunda marca onde ela desce, os terremotos começam cada vez mais fundo ao longo da placa que afunda, e a água expulsa dela derrete o manto acima, alimentando uma cadeia de vulcões como os Andes.</p>
      <p>Onde duas placas oceânicas convergem, a subducção constrói um <b>arco de ilhas</b> vulcânico (Japão, Ilhas Aleutas). Onde dois continentes colidem, nenhum afunda e a crosta se enruga em montanhas (o Himalaia). Os <b>pontos quentes</b>, plumas de manto quente sob o meio de uma placa, formam cadeias de ilhas vulcânicas como o Havaí. A maior parte dos vulcões e dos grandes terremotos do mundo circunda o Pacífico ao longo de suas zonas de subducção: o <b>Círculo de Fogo</b>.</p>
      <p><b>Com que velocidade?</b> O Atlântico se alarga cerca de ${M.SPREAD.rate} cm por ano na Dorsal Mesoatlântica. O assoalho oceânico a ${k(M.AGE_EX.km)} km de uma dorsal, afastado a ${M.SPREAD.rate} cm por ano, tem</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>Na figura, a fossa está a ${k(M.RIDGE_KM)} km da dorsal, então o assoalho oceânico que afunda ali tem cerca de ${M.TRENCH_AGE} milhões de anos.</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "Uma dorsal e uma zona de subducção",
  },
  {
    kicker: '4.2', title: "Formação e erosão do solo", sub: "horizontes formados devagar, perdidos rápido",
    body: `
      <p class="lede">O solo é uma mistura de rocha intemperizada, matéria orgânica, água e ar. Ele se forma onde o <b>material de origem</b>, a rocha-matriz ou o sedimento abaixo, sofre intemperismo e recebe matéria orgânica dos seres vivos.</p>
      <p>O <b>intemperismo</b> fragmenta a rocha. Ele é físico (gelo que se expande nas fissuras, raízes que as alargam), químico (chuva ácida, ácido carbônico dissolvendo calcário, oxidação) ou biológico (líquens, animais escavadores). Cinco fatores definem que tipo de solo se forma: material de origem, clima, organismos, <b>topografia</b> (a declividade) e tempo.</p>
      <p><b>A figura</b> é um perfil de solo típico. Suas camadas, os <b>horizontes</b>, se formam conforme a água leva material para baixo:</p>
      <table class="data">
        <tr><th>horizonte</th><th>profundidade (cm)</th><th>o que é</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>O solo se forma devagar: pode levar até ${k(M.FORM.years)} anos para formar ${M.FORM.cm} cm de solo superficial. Ele pode ser perdido muito mais rápido.</p>
      <p>A <b>erosão</b> é a remoção do solo pela água e pelo vento, que o depositam em outro lugar, muitas vezes como sedimento em riachos. Na metade gramada da figura, a chuva se infiltra (azul) e as raízes seguram o solo; na metade nua, ela escorre e leva o solo superficial (vermelho) até o riacho. Revolvimento do solo, superpastejo, desmatamento e construção deixam o solo nu. Quebra-ventos, aração em curvas de nível, terraceamento, plantio direto e manutenção de uma cobertura vegetal reduzem a erosão.</p>
      <p><b>Exemplo</b> (taxas hipotéticas). Um hectare de solo superficial com 1 cm de profundidade, com densidade aparente de ${M.EROSION.density} g/cm³, tem massa de</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>Um solo nu que perde ${M.EROSION.bare} t/ha por ano perde esse centímetro em ${M.YEARS_PER_CM.bare} anos; com cobertura de grama, perdendo ${M.EROSION.grass} t/ha por ano, levaria ${M.YEARS_PER_CM.grass} anos.</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "Um perfil de solo",
  },
  {
    kicker: '4.3', title: "Composição e propriedades do solo", sub: "o triângulo de textura, a água e a fertilidade",
    body: `
      <p class="lede">A parte mineral de um solo é uma mistura de três tamanhos de partículas. Suas proporções, a <b>textura</b> do solo, definem quanta água ele retém, com que rapidez a água escoa por ele e quão bem ele alimenta as plantas.</p>
      <table class="data">
        <tr><th>partícula</th><th>diâmetro (mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>O <b>triângulo de textura do solo</b> permite identificar e comparar tipos de solo a partir de suas porcentagens de argila, silte e areia. Um solo é um ponto: leia a argila em linha reta até o lado esquerdo, o silte subindo pelas linhas paralelas ao lado esquerdo até o lado direito e a areia descendo pelas linhas paralelas ao lado direito até a base. As três sempre somam 100%. O ponto da figura percorre o triângulo; o frasco ao lado mostra a mesma amostra decantada na água, com a areia no fundo (ela afunda primeiro), depois o silte e depois a argila.</p>
      <p>Um solo com ${M.TOUR[0][0]}% de areia, ${M.TOUR[0][1]}% de silte e ${M.TOUR[0][2]}% de argila se enquadra em <b>${M.texture(...M.TOUR[0])}</b>. O <b>solo franco</b> é uma mistura de argila, silte e areia que pode sustentar diversas culturas.</p>
      <p><b>Água.</b> A <b>porosidade</b> é a parcela do volume de um solo que é espaço poroso; a <b>permeabilidade</b> é a facilidade com que a água se move por esses poros. O solo arenoso tem poros grandes: a água se infiltra e escoa rápido, então retém pouca para as plantas e perde nutrientes por lixiviação. A argila tem poros minúsculos: escoa devagar, retém a água com firmeza e pode ficar encharcada. O solo franco equilibra os dois. Solo com mais matéria orgânica retém mais água.</p>
      <p>A <b>fertilidade</b> é a capacidade de um solo de sustentar o crescimento das plantas. As partículas de argila e o húmus têm cargas negativas que retêm cátions nutrientes como K<sup>+</sup>, Ca<sup>2+</sup> e Mg<sup>2+</sup> (<b>troca catiônica</b>), então solos ricos em argila e em matéria orgânica tendem a ser férteis. A erosão, a lixiviação e a colheita das culturas esgotam os nutrientes. Os testes de solo medem pH, nitrato, fosfato e potássio, a velocidade com que a água percola e quanta água o solo retém.</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "O triângulo de textura do solo",
  },
  {
    kicker: '4.4', title: "A atmosfera da Terra", sub: "seus gases e suas camadas",
    body: `
      <p class="lede">A atmosfera é uma camada fina de gases mantida pela gravidade. O ar seco tem ${M.AIR[0][2]}% de nitrogênio, ${M.AIR[1][2]}% de oxigênio e ${M.AIR[2][2]}% de argônio em volume, com dióxido de carbono a cerca de ${M.CO2_PPM} partes por milhão (0.04%). O vapor de água varia de quase nada a cerca de 4%.</p>
      <p>As camadas são nomeadas pela forma como a temperatura muda com a altura (a curva preta):</p>
      <table class="data">
        <tr><th>camada</th><th>altitude (km)</th><th>temperatura</th><th>o que acontece ali</th></tr>
        <tr><td>troposfera</td><td>0–${M.LAYERS[0].hi}</td><td>cai com a altura</td><td>o tempo; a maior parte da massa do ar e quase todo o seu vapor de água</td></tr>
        <tr><td>estratosfera</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>sobe com a altura</td><td>a camada de ozônio absorve a luz ultravioleta</td></tr>
        <tr><td>mesosfera</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>cai com a altura</td><td>a camada mais fria; meteoros se queimam</td></tr>
        <tr><td>termosfera</td><td>acima de ${M.LAYERS[3].lo}</td><td>sobe com a altura</td><td>absorve raios X e ultravioleta distante; auroras</td></tr>
      </table>
      <p>Acima da termosfera, a tênue <b>exosfera</b> se dissipa no espaço. Os limites variam: a troposfera é mais espessa sobre o equador do que sobre os polos.</p>
      <p><b>Por que o ziguezague?</b> A troposfera é aquecida por baixo, pelo solo, então esfria para cima, cerca de ${M.LAPSE} °C por km na atmosfera padrão. Na estratosfera, o ozônio (O<sub>3</sub>, ${M.OZONE.lo}–${M.OZONE.hi} km, azul) absorve a luz ultravioleta e aquece o ar, então a temperatura volta a subir. A mesosfera tem pouco para absorver a luz solar e esfria para cima. Na termosfera, as poucas moléculas existentes absorvem a radiação mais energética do Sol e chegam a temperaturas muito altas.</p>
      <p>A camada de ozônio protege a vida da radiação ultravioleta, que danifica o DNA. Os gases de efeito estufa da troposfera, vapor de água, CO<sub>2</sub>, metano e outros, mantêm a superfície da Terra quente o bastante para a vida.</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "Temperatura ao longo da atmosfera",
  },
  {
    kicker: '4.5', title: "Padrões globais de vento", sub: "aquecimento desigual e uma Terra em rotação",
    body: `
      <p class="lede">Os ventos globais começam com a luz solar. Ela é mais intensa no equador, então o ar ali é o mais aquecido, fica menos denso e sobe; o ar nos polos é frio e denso e desce. O ar flui da alta para a baixa pressão para igualar a diferença.</p>
      <p><b>Três células em cada hemisfério.</b> No equador, o ar quente e úmido sobe, esfria e solta sua água como chuva forte: as florestas tropicais. Nas alturas, ele flui para os polos e desce perto de 30° N e S como ar seco, então muitos dos grandes desertos do mundo ficam perto de 30° (o Saara, o Arábico, o Australiano). Esse ciclo é a <b>célula de Hadley</b> (vermelho). Perto de 60°, o ar sobe de novo, trazendo chuva, e nos polos ele desce: a <b>célula polar</b>. Entre elas, a <b>célula de Ferrel</b> gira no sentido contrário.</p>
      <p><b>O efeito Coriolis.</b> A Terra gira para leste, então o ar que se move sobre sua superfície é desviado para a direita no Hemisfério Norte e para a esquerda no Sul. O ar que volta ao equador pela superfície é desviado nos <b>ventos alísios</b>, que sopram do nordeste (ao sul do equador, do sudeste). O ar que flui para os polos entre 30° e 60° se torna os <b>ventos de oeste</b>; o ar que sai dos polos se torna os <b>ventos polares de leste</b>.</p>
      <table class="data">
        <tr><th>latitude</th><th>vento de superfície</th><th>ar</th><th>clima</th></tr>
        <tr><td>0°</td><td>calmaria (os calmos equatoriais)</td><td>subindo</td><td>úmido</td></tr>
        <tr><td>0–30°</td><td>ventos alísios</td><td></td><td></td></tr>
        <tr><td>30°</td><td>calmaria</td><td>descendo</td><td>seco</td></tr>
        <tr><td>30–60°</td><td>ventos de oeste</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>subindo</td><td>úmido</td></tr>
        <tr><td>60–90°</td><td>ventos polares de leste</td><td></td><td></td></tr>
      </table>
      <p>Esses ventos levam calor dos trópicos para os polos, movem as correntes oceânicas de superfície e decidem onde chove, de modo que moldam o padrão dos biomas.</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Células de circulação atmosférica",
  },
  {
    kicker: '4.6', title: "Bacias hidrográficas", sub: "toda a terra que escoa para um mesmo lugar",
    body: `
      <p class="lede">Uma <b>bacia hidrográfica</b> (bacia de drenagem) é toda a terra que escoa para um mesmo corpo d’água: um riacho, um rio, um lago ou uma baía. Seus limites são os <b>divisores de água</b>, topos de cumes onde a chuva que cai de um lado escoa para uma saída e a do outro lado para outra.</p>
      <p><b>A figura.</b> As gotas de chuva seguem o caminho mais íngreme morro abaixo. Toda gota dentro dos divisores vermelhos acaba no riacho e sai pelo lago na saída; uma gota que cai logo além de um divisor escoa para a bacia vizinha.</p>
      <p>As bacias se encaixam: as pequenas deságuam nas maiores. A da Baía de Chesapeake abrange cerca de ${k(M.CHESAPEAKE.mi2)} milhas quadradas em seis estados e em Washington, D.C.</p>
      <p><b>O que molda uma bacia.</b> Sua área, comprimento e declividade, seus solos e sua vegetação definem a rapidez com que a água chega ao riacho. O terreno íngreme, nu ou pavimentado manda a água embora rápido como escoamento superficial, com sedimentos e poluentes; a floresta e as zonas úmidas a retardam, a filtram e a deixam se infiltrar para recarregar as águas subterrâneas.</p>
      <p><b>A atividade humana em qualquer ponto de uma bacia chega à sua saída.</b> Fertilizante e esterco das fazendas levam nitrogênio e fósforo rio abaixo (alimentando floração de algas na baía); a derrubada de florestas e a pavimentação do solo para as cidades acrescentam sedimentos e fazem as cheias chegarem mais altas e mais rápidas; a mineração e a indústria acrescentam metais tóxicos.</p>
      <p><b>Exemplo</b> (hipotético). Caem ${F(M.STORM.cm)} cm de chuva sobre uma bacia de ${M.STORM.km2} km²:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>Se ${pct(M.STORM.runoff)} escoa em vez de se infiltrar, ${k(M.STORM_RUNOFF)} m³ chegam ao riacho.</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "Uma bacia hidrográfica e seus divisores",
  },
  {
    kicker: '4.7', title: "Radiação solar e as estações do ano da Terra", sub: "o ângulo da luz e a inclinação do eixo",
    body: `
      <p class="lede">A <b>insolação</b> é a radiação solar que chega à superfície da Terra. Ela é mais intensa onde o Sol está alto, a pino, e mais fraca em direção aos polos.</p>
      <p><b>Ângulo.</b> Um feixe de luz solar que atinge o solo de frente ilumina a menor área. Quando o Sol está mais baixo, o mesmo feixe se espalha sobre uma área maior (o detalhe) e atravessa mais atmosfera no caminho. A energia por metro quadrado cai em proporção ao seno da altura do Sol. No topo da atmosfera, de frente, a luz solar entrega cerca de ${k(M.SOLAR)} W/m².</p>
      <p><b>Estações do ano.</b> O eixo da Terra é inclinado ${M.TILT}° e continua apontando para o mesmo lado no espaço enquanto a Terra orbita o Sol (o eixo vermelho). Por volta do solstício de junho, o Hemisfério Norte se inclina para o Sol: o Sol fica alto ao meio-dia, os dias são longos, e é verão ali e inverno no sul. Seis meses depois, o sul se inclina para o Sol. Nos equinócios, nenhum dos dois se inclina, e o Sol fica a pino no equador.</p>
      <p>A altura do Sol ao meio-dia na latitude <i>φ</i>, quando o Sol está a pino na latitude <i>δ</i>, é 90° − |<i>φ</i> − <i>δ</i>|. A ${M.SUN.lat}° N:</p>
      <table class="data">
        <tr><th>data</th><th>Sol a pino em</th><th>altura do Sol ao meio-dia</th><th>energia por m² de solo</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0° (equador)"}</td><td>${F(x.e)}°</td><td>${pct(x.i)} da incidência perpendicular</td></tr>`).join('')}
      </table>
      <p>A distância não causa as estações do ano: a Terra está mais perto do Sol no início de janeiro (cerca de ${M.ORBIT.peri} milhões de km) e mais longe no início de julho (cerca de ${M.ORBIT.aph} milhões de km), durante o inverno e o verão do norte.</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "As estações do ano",
  },
  {
    kicker: '4.8', title: "A geografia e o clima da Terra", sub: "montanhas, oceanos e a sombra de chuva",
    body: `
      <p class="lede">O <b>tempo</b> é o estado da atmosfera ao longo de horas e dias; o <b>clima</b> é seu padrão de longo prazo de temperatura e precipitação. O clima depende da latitude, dos ventos globais, das correntes oceânicas, da distância do mar, da altitude e do relevo.</p>
      <p><b>A sombra de chuva.</b> O ar úmido do oceano, empurrado contra uma cadeia de montanhas, é forçado a subir pelo lado de <b>barlavento</b>. O ar que sobe se expande e esfria; quando esfria até o ponto de orvalho, seu vapor de água se condensa em nuvem e cai como chuva ou neve. Tendo perdido a umidade, o ar desce pelo lado de <b>sotavento</b>, é comprimido e esquenta, e a terra além é seca: um deserto na sombra de chuva das montanhas, como a Grande Bacia a leste da Sierra Nevada ou a estepe patagônica a leste dos Andes.</p>
      <p><b>A figura</b> usa taxas típicas: o ar não saturado esfria cerca de ${R.dry} °C por km ao subir; depois que a nuvem se forma, a condensação libera calor e ele esfria só cerca de ${R.wet} °C por km. O ar a ${R.T0} °C ao nível do mar chega à base da nuvem a ${R.base} km:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>Descendo seco, ele esquenta ${R.dry} °C por km o caminho todo: ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C de volta ao nível do mar, mais quente e muito mais seco do que começou.</p>
      <p><b>Oceanos.</b> A água tem calor específico alto, cerca de ${M.HEAT.water} J/(g·°C), contra cerca de ${M.HEAT.soil} do solo seco, então esquenta e esfria devagar: as costas têm verões e invernos mais amenos do que o interior dos continentes na mesma latitude. As correntes oceânicas também movem calor: a Corrente do Golfo leva água quente para o norte e mantém a Europa Ocidental amena para sua latitude.</p>
      <p><b>Altitude.</b> O ar esfria com a altura, então os climas de montanha são mais frios do que as terras baixas ao redor.</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "Uma sombra de chuva",
  },
  {
    kicker: '4.9', title: "El Niño e La Niña", sub: "as oscilações do Pacífico e o tempo no mundo",
    body: `
      <p class="lede">O <b>El Niño–Oscilação Sul</b> (ENSO) é um ciclo natural do Pacífico tropical: a cada 2 a 7 anos, seus ventos e águas de superfície passam de um padrão a outro, e o tempo ao redor do mundo muda com eles.</p>
      <p><b>Um ano normal (neutro).</b> Os ventos alísios sopram de leste a oeste ao longo do equador e empilham água quente de superfície no Pacífico ocidental, perto da Indonésia e da Austrália. Ali o limite entre a água quente de superfície e a água fria profunda, a <b>termoclina</b>, fica a cerca de ${M.WEST_M} m de profundidade; na costa da América do Sul, ela está a apenas cerca de ${M.EAST_M} m. Na costa do Peru, como o vento empurra a água de superfície para longe, água fria e rica em nutrientes <b>aflora</b> de baixo e sustenta algumas das pescarias mais ricas da Terra. A água quente no oeste alimenta o ar ascendente e a chuva forte.</p>
      <p><b>El Niño.</b> Os ventos alísios enfraquecem ou até se invertem. A água quente se espalha para leste pelo Pacífico e a termoclina se achata, então a ressurgência na costa da América do Sul traz à tona apenas água quente. As pescarias entram em colapso; o Peru e o Equador sofrem inundações; a Indonésia e a Austrália sofrem seca e incêndios florestais; o sul dos Estados Unidos tende a ter um inverno mais chuvoso. A temperatura média global sobe por um tempo.</p>
      <p>A <b>La Niña</b> é o oposto: alísios mais fortes, água mais fria e mais ressurgência no leste, chuva mais forte no oeste e, muitas vezes, seca no sul dos Estados Unidos.</p>
      <p>A NOAA declara condições de El Niño quando a temperatura da superfície do mar no Pacífico equatorial central (a região Niño 3.4) fica pelo menos ${M.ENSO.thr} °C acima da média, e de La Niña quando fica pelo menos ${M.ENSO.thr} °C abaixo. A figura percorre neutro, El Niño, neutro e La Niña.</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "O Pacífico equatorial",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "Litosfera oceânica: basalto formado na dorsal, mais antigo e mais frio (e mais profundo) quanto mais longe viajou. Na fossa, ele é denso o bastante para afundar no manto.", facts: () => [["da dorsal à fossa", `${k(M.RIDGE_KM)} km`], ["idade na fossa", `${M.TRENCH_AGE} milhões de anos`]] },
  west: { text: "A placa do outro lado da dorsal, afastando-se na mesma velocidade. Suas faixas magnéticas espelham as do lado próximo.", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "A crosta continental é mais espessa e menos densa que a oceânica, então, onde as duas convergem, a placa oceânica afunda sob ela. O magma que sobe da placa constrói vulcões na borda do continente.", facts: () => [] },
  mantle: { text: "A astenosfera: rocha sólida quente o bastante para fluir muito devagar. A convecção aqui leva o calor para fora da Terra e move as placas acima.", facts: () => [] },
  sea: { text: "O oceano sobre as placas. É mais raso sobre a dorsal jovem e quente e mais profundo na fossa.", facts: () => [] },
  ridge: { text: "Um limite divergente. O magma sobe pelo espaço enquanto as placas se separam e esfria como novo assoalho oceânico, registrando o campo magnético da época.", facts: () => [['type', 'divergent']] },
  melt: { text: "A água expulsa da placa que afunda reduz o ponto de fusão do manto acima dela. O magma sobe para alimentar os vulcões.", facts: () => [['type', 'convergent']] },
  quakes: { text: "Os terremotos ocorrem onde as placas se atritam, cada vez mais fundo ao longo da placa que afunda.", facts: () => [] },
  motion: { text: "As placas se movem alguns centímetros por ano: devagar, mas, ao longo de milhões de anos, o bastante para abrir e fechar oceanos.", facts: () => [['example', `${k(M.AGE_EX.km)} km em ${M.ageMyr(M.AGE_EX.km)} milhões de anos`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "A cobertura vegetal protege o solo: as folhas amortecem o impacto das gotas de chuva, as raízes prendem o solo e a matéria vegetal morta acrescenta húmus.", facts: () => [["erosão, com grama", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "A chuva ou se infiltra no solo ou escorre pela superfície. O solo nu, compactado ou pavimentado manda mais dela embora como escoamento superficial.", facts: () => [] },
  infil: { text: "A água que se infiltra leva minerais dissolvidos e argila fina para fora dos horizontes superiores (lixiviação) e os deposita no horizonte B.", facts: () => [] },
  erosion: { text: "Solo superficial levado pelo escoamento do solo nu. O horizonte A, a camada mais fértil, vai primeiro.", facts: () => [["solo nu", `${M.EROSION.bare} t/ha/yr`], ["1 cm de solo superficial perdido em", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "O solo erodido vira sedimento: turva a água, soterra o cascalho onde os peixes desovam e carrega nutrientes e pesticidas.", facts: () => [] },
  // 4.3
  triangle: { text: "O triângulo de textura do solo do USDA. Cada lado é um tamanho de partícula de 0 a 100%; cada ponto interno é uma mistura das três.", facts: () => [] },
  classes: { text: "As doze classes de textura, da areia à argila. O franco fica no meio: uma mistura de areia, silte e argila.", facts: () => [] },
  sample: { text: "O ponto da amostra. Leia a argila em linha reta até o lado esquerdo, o silte pelas linhas paralelas ao lado esquerdo e a areia pelas linhas paralelas ao lado direito.", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "Um teste do frasco: agite o solo na água e deixe decantar. A areia afunda em cerca de um minuto, o silte em horas, a argila pode levar um dia ou mais.", facts: () => [] },
  sandL: { text: "Areia: os maiores grãos, de 0.05 a 2 mm. Poros grandes: a água escoa rápido e poucos nutrientes são retidos.", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "Silte: 0.002 a 0.05 mm, entre a areia e a argila em todas as propriedades.", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "Argila: abaixo de 0.002 mm. Poros minúsculos retêm a água com firmeza e escoam devagar; as superfícies carregadas retêm cátions nutrientes.", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}: de cerca de ${L.lo} a ${L.hi} km${L.key === 'thermo' ? " e acima" : ''}; temperatura ${L.trend}.`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["topo da camada", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "A camada de ozônio, onde o O₃ se concentra. Ela absorve a maior parte da radiação ultravioleta do Sol, o que aquece a estratosfera e protege a vida abaixo.", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "Temperatura em função da altitude na Atmosfera Padrão dos EUA (1976). Cada mudança de direção marca o limite de uma camada.", facts: () => [["nível do mar", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][1]} °C a ${M.PROFILE[1][0]} km`], ['mesopause', `${M.PROFILE[7][1]} °C a ${M.PROFILE[7][0]} km`]] },
  probe: { text: "Uma medição em uma altitude, como a que um balão ou foguete faria na subida.", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "Nitrogênio, N₂: a maior parte do ar e quimicamente pouco reativo. Bactérias o fixam em formas que os seres vivos podem usar.", facts: () => [["parcela do ar seco", `${M.AIR[0][2]}%`]] },
  o2: { text: "Oxigênio, O₂, produzido pela fotossíntese e usado na respiração e na combustão.", facts: () => [["parcela do ar seco", `${M.AIR[1][2]}%`]] },
  ar: { text: "O argônio, um gás inerte, compõe quase todo o último 1%. O dióxido de carbono é uma parcela minúscula, mas um forte gás de efeito estufa.", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `cerca de ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "A Terra, aquecida com mais força no equador, onde a luz solar chega quase de frente, e girando para leste.", facts: () => [] },
  hadley: { text: "As células de Hadley: o ar sobe no equador, flui para os polos nas alturas, desce perto de 30° e volta pela superfície como ventos alísios.", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `${F(p.lat, 0)}° N`], ['now', p.stage]]; } },
  ferrel: { text: "As células de Ferrel, entre 30° e 60°: movidas pelas células de cada lado, descendo a 30° e subindo a 60°.", facts: () => [] },
  polar: { text: "As células polares: ar frio e denso descendo sobre os polos e se espalhando em direção a 60°, onde encontra ar mais ameno e sobe.", facts: () => [] },
  trades: { text: "Os ventos alísios: o ar de superfície que volta ao equador, desviado para oeste pelo efeito Coriolis. Do nordeste no norte, do sudeste no sul.", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "Os ventos de oeste: o ar de superfície que flui para os polos entre 30° e 60°, desviado para leste. Eles levam o tempo pela América do Norte e pela Europa de oeste para leste.", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "Os ventos polares de leste: ar frio que flui para longe dos polos, desviado para oeste.", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "A superfície do terreno. A água sempre desce, então a forma do terreno decide para onde vai cada gota.", facts: () => [] },
  streamS: { text: "O riacho e o lago na saída: toda gota que cai dentro dos divisores passa por aqui.", facts: () => [["escoamento da tempestade (hipotético)", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "Os divisores: as linhas de cume que delimitam a bacia. A chuva que cai de um lado ou do outro escoa para uma saída diferente.", facts: () => [] },
  inside: { text: "Chuva dentro dos divisores. O que ela carrega no caminho, solo, fertilizante, óleo das estradas, acaba na saída.", facts: () => [] },
  outside: { text: "A chuva logo além de um divisor flui no sentido oposto, para uma bacia vizinha.", facts: () => [] },
  // 4.7
  sunS: { text: "O Sol. Sua luz chega à Terra como raios quase paralelos.", facts: () => [["no topo da atmosfera", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "A órbita da Terra é quase circular. A Terra está mais perto do Sol no início de janeiro, então a distância não explica as estações do ano.", facts: () => [['closest', `${M.ORBIT.peri} milhões de km`], ['farthest', `${M.ORBIT.aph} milhões de km`]] },
  earth: { text: "A Terra com seu equador, trópicos e círculos polares. Os trópicos marcam até onde, ao norte e ao sul, o Sol pode ficar a pino.", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `O eixo da Terra, inclinado ${M.TILT}° e sempre apontando para o mesmo lado. O ponto vermelho marca onde o Sol está a pino.`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["Sol a pino em", lat(d)]]; } },
  rays: { text: "Luz solar chegando do Sol.", facts: () => [] },
  ground: { text: `Terreno plano a ${M.SUN.lat}° N.`, facts: s => [["altura do Sol ao meio-dia", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "Um feixe de luz solar de largura fixa: a mesma energia, seja qual for a data.", facts: () => [] },
  patch: { text: "O terreno que o feixe ilumina. Sua área é 1/sen da altura do Sol vezes a do feixe, então a energia por metro quadrado é sen da altura do Sol vezes o valor perpendicular.", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["área iluminada / feixe", F(1 / M.intensity(e), 2)], ["energia por m²", `${pct(M.intensity(e))} do valor perpendicular`]]; } },
  // 4.8
  sea2: { text: "O oceano, onde o ar capta seu vapor de água.", facts: () => [] },
  range: { text: "Uma cadeia de montanhas atravessada ao vento predominante, forçando o ar a subir sobre ela.", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "A encosta de barlavento recebe a chuva e sustenta floresta.", facts: () => [] },
  cloud: { text: "A nuvem se forma onde o ar ascendente esfriou o bastante para seu vapor de água se condensar.", facts: () => [["base da nuvem", `${R.base} km`]] },
  rainR: { text: "Chuva no lado de barlavento: a água que o ar trouxe do oceano.", facts: () => [] },
  parcel: { text: "Uma parcela de ar. Ao subir, ela se expande e esfria; depois de saturada, esfria mais devagar, porque a condensação libera calor. Ao descer, ela é comprimida e esquenta.", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["altura do terreno", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "Água fria abaixo da termoclina: densa e rica em nutrientes da decomposição da matéria orgânica que afunda.", facts: () => [] },
  warm: { text: "A camada quente da superfície. Os ventos alísios a empilham a oeste; quando enfraquecem, ela se espalha para leste.", facts: s => { const e = M.enso(s.c); return [["Anomalia Niño 3.4 (modelo)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "A termoclina, onde a temperatura cai rapidamente com a profundidade. Ela se inclina para cima em direção ao leste em um ano normal e se achata no El Niño.", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "Indonésia e norte da Austrália: chuvosas quando há água quente por perto, em seca durante o El Niño.", facts: () => [] },
  samerica: { text: "Peru e Equador: normalmente secos, com ressurgência fria ao largo da costa; alagados nos anos de El Niño.", facts: () => [] },
  tradesE: { text: "Os ventos alísios, soprando de leste a oeste ao longo do equador. Eles enfraquecem no El Niño e se fortalecem na La Niña.", facts: s => [['strength', `${pct(Math.max(0, M.trades(M.enso(s.c))))} do normal`]] },
  upwell: { text: "Ressurgência na costa da América do Sul: quando a água da superfície é empurrada para oeste, a água fria e rica em nutrientes sobe para substituí-la, alimentando o plâncton e a pesca de anchovas.", facts: () => [] },
  storms: { text: "Ar ascendente e chuva forte ficam sobre a água mais quente. No El Niño eles se deslocam para leste, até o Pacífico central.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs

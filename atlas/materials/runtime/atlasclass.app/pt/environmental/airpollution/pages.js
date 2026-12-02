// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Poluição atmosférica", sub: "smog, inversões térmicas e chuva ácida",
    body: `
      <p class="lede">Poluição do ar é qualquer substância no ar em nível alto o bastante para prejudicar pessoas, outros seres vivos ou materiais. A maior parte vem da queima de combustíveis: carvão em usinas, gasolina e diesel em veículos.</p>
      <p>Na figura, uma usina a carvão e um carro liberam gases e partículas. Alguns são nocivos já ao sair da chaminé ou do escapamento. Outros mudam no ar: a favor do vento, sob luz solar e ar úmido, o dióxido de enxofre vira gotículas de ácido sulfúrico e o dióxido de nitrogênio ajuda a formar ozônio (vermelho).</p>
      <p>O capítulo acompanha esses poluentes. Ele os separa em primários e secundários, mostra como a luz solar produz o smog fotoquímico, como uma camada de ar quente o aprisiona e como partículas e poluentes de interiores, como o radônio, prejudicam a saúde. Depois trata dos dispositivos e das leis que reduzem as emissões, da chuva ácida e do ruído.</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "Poluentes de uma usina e de um carro",
  },
  {
    kicker: '7.1', title: "Introdução à poluição do ar", sub: "poluentes primários e secundários, e a Lei do Ar Limpo (Clean Air Act)",
    body: `
      <p class="lede">Um <b>poluente primário</b> é liberado diretamente no ar por uma fonte natural ou humana. Um <b>poluente secundário</b> se forma quando poluentes primários reagem entre si ou com outras substâncias do ar, como água, oxigênio ou luz solar.</p>
      <p><b>Queima de combustíveis fósseis.</b> A combustão do carvão libera dióxido de carbono, dióxido de enxofre, metais tóxicos como o mercúrio e material particulado. A queima de qualquer combustível fóssil libera óxidos de nitrogênio (NO<sub>x</sub>), monóxido de carbono, hidrocarbonetos e material particulado. O dióxido de enxofre vem do enxofre do combustível: sobretudo o carvão e o diesel.</p>
      <p>Os óxidos de nitrogênio levam ao ozônio e ao smog fotoquímico e se transformam em ácido nítrico na atmosfera, causando chuva ácida. Na figura, o NO<sub>2</sub> vira ozônio (O<sub>3</sub>) e o SO<sub>2</sub> vira ácido sulfúrico (H<sub>2</sub>SO<sub>4</sub>) a favor do vento: ambos são secundários.</p>
      <table class="data">
        <tr><th>poluente</th><th>tipo</th><th>principais fontes</th></tr>
        <tr><td>CO<sub>2</sub>, CO</td><td>primário</td><td>combustão de combustíveis fósseis e lenha</td></tr>
        <tr><td>SO<sub>2</sub></td><td>primário</td><td>carvão, diesel; vulcões</td></tr>
        <tr><td>NO<sub>x</sub></td><td>primário</td><td>veículos, usinas; raios</td></tr>
        <tr><td>material particulado</td><td>primário</td><td>combustão, poeira; incêndios florestais</td></tr>
        <tr><td>O<sub>3</sub> junto ao solo</td><td>secundário</td><td>NO<sub>x</sub> e COVs sob luz solar</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub></td><td>secundário</td><td>SO<sub>2</sub> e NO<sub>x</sub> com água e oxigênio</td></tr>
      </table>
      <p><b>A Lei do Ar Limpo (Clean Air Act)</b> (${M.CAA_YEAR}) permite que a Agência de Proteção Ambiental dos EUA (EPA) defina padrões de qualidade do ar para seis <b>poluentes critério</b>: ${M.CRITERIA.join(', ')}. Com base nela, a EPA eliminou gradualmente o chumbo da gasolina, e o chumbo no ar dos EUA caiu cerca de ${pct(M.LEAD_DROP)} entre 1980 e 2023.</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "Poluentes primários e secundários",
  },
  {
    kicker: '7.2', title: "Smog fotoquímico", sub: "óxidos de nitrogênio, COVs e luz solar produzem ozônio",
    body: `
      <p class="lede">O <b>smog fotoquímico</b> se forma quando óxidos de nitrogênio e compostos orgânicos voláteis reagem sob calor e luz solar. Seu principal produto é o ozônio junto ao solo, com outros irritantes como os nitratos de peroxiacila (PANs).</p>
      <p>Os <b>compostos orgânicos voláteis</b> (COVs) são compostos de carbono que evaporam à temperatura ambiente: gasolina, formaldeído, solventes de tinta. As árvores são uma fonte natural.</p>
      <p><b>As reações.</b> A luz solar (comprimentos de onda abaixo de cerca de ${M.WAVE.NO2} nm) divide o dióxido de nitrogênio, e o átomo livre de oxigênio se junta a uma molécula de O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>Isso sozinho produz pouco ozônio, porque o NO o destrói tão rápido quanto ele se forma (faixa de cima):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>Com COVs, a luz solar produz radicais de COV (RO<sub>2</sub>) que transformam o NO de volta em NO<sub>2</sub> sem consumir ozônio (faixa de baixo). Cada volta do ciclo agora deixa uma molécula de ozônio para trás, e o ozônio se acumula.</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>Onde e quando.</b> O smog é pior nas cidades, com muitos veículos, em dias quentes, ensolarados e sem vento. Ele causa problemas respiratórios, agrava a asma, irrita os olhos e danifica folhas de plantas, diminuindo a produtividade das lavouras. Reduz-se cortando as emissões de óxidos de nitrogênio e COVs.</p>
      <p>O ozônio nas alturas da estratosfera protege a vida da luz ultravioleta (Unidade 9). Junto ao solo, a mesma molécula é um poluente.</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "Ozônio formado e destruído",
  },
  {
    kicker: '7.2', title: "Um dia de smog", sub: "NO de manhã, ozônio à tarde",
    body: `
      <p class="lede">Num dia ensolarado em uma cidade, os poluentes do smog fotoquímico atingem o pico um após o outro.</p>
      <p>O gráfico mostra um dia de verão hipotético com a forma típica. O <b>óxido nítrico</b> (NO) dos escapamentos atinge o pico no horário de rush da manhã, por volta de ${hr(M.PEAK.NO)}. Ao reagir com o oxigênio do ar, o <b>dióxido de nitrogênio</b> atinge o pico algumas horas depois, por volta de ${hr(M.PEAK.NO2)}. O <b>ozônio</b> aumenta à medida que a luz solar se intensifica e o NO<sub>2</sub> se acumula, e atinge o pico no meio da tarde, por volta de ${hr(M.PEAK.O3)}, aqui com ${M.O3_PEAK} ppb, acima do padrão da EPA de ${M.O3_STD} ppb.</p>
      <p>Depois do pôr do sol não se forma mais ozônio, e o NO da noite destrói o que sobrou (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>), então o ozônio cai durante a noite.</p>
      <p>Os níveis de ozônio são mais altos no verão do que no inverno, porque há mais luz solar e calor para impulsionar as reações.</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "Smog ao longo de um dia",
  },
  {
    kicker: '7.3', title: "Inversão térmica", sub: "ar quente sobre ar frio aprisiona a poluição",
    body: `
      <p class="lede">Normalmente o ar esfria com a altura, cerca de ${I.lapse} °C por quilômetro em média. O ar aquecido junto ao solo sobe, levando poluentes para cima e espalhando-os.</p>
      <p>Em uma <b>inversão térmica</b>, esse gradiente se inverte perto do solo: o ar da superfície é mais frio que o ar acima dele. O ar frio é mais denso que o quente, então não consegue subir através da camada quente, que age como uma tampa. O smog e o material particulado ficam presos perto do chão, onde as pessoas respiram.</p>
      <p>No perfil hipotético da figura, a inversão é mais forte quando o solo está a ${F(M.T_SURF, 0)} °C e o ar a ${I.top} m está a ${F(M.T_TOP)} °C: mais quente em cima. A fumaça não sobe além do topo da inversão. Quando a inversão enfraquece, o perfil volta a se inclinar e a fumaça sobe livremente.</p>
      <p><b>Causas.</b> Em noites claras e calmas, o solo perde calor rápido e esfria o ar em contato com ele. O ar frio também escorre para os vales. Cidades em vales ou bacias cercadas por montanhas, como Los Angeles, a Cidade do México e Salt Lake City, têm inversões frequentes. A luz solar aquecendo o solo, ou o vento, as desfaz.</p>
      <p><b>Efeitos.</b> A poluição aprisionada causa problemas respiratórios. Em Londres, em dezembro de ${M.LONDON.year}, uma inversão manteve a fumaça de carvão sobre a cidade por ${M.LONDON.days} dias, e cerca de ${k(M.LONDON.deaths)} pessoas morreram.</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "Uma inversão térmica",
  },
  {
    kicker: '7.4', title: "CO₂ atmosférico e material particulado", sub: "fontes naturais, PM₁₀ e PM₂.₅, e névoa seca",
    body: `
      <p class="lede">O dióxido de carbono e as partículas entram no ar tanto de forma natural quanto pela atividade humana.</p>
      <p>O <b>dióxido de carbono</b> vem naturalmente da respiração celular, da decomposição e das erupções vulcânicas; as pessoas o acrescentam queimando combustíveis fósseis e florestas. Em Mauna Loa, a média foi de ${M.CO2PPM.now} ppm em ${M.CO2PPM.year}, contra cerca de ${M.CO2PPM.pre} ppm antes da Revolução Industrial.</p>
      <p>O <b>material particulado</b> (MP) são partículas sólidas ou líquidas suspensas no ar. As fontes naturais incluem poeira, sal marinho, pólen, cinzas vulcânicas e fumaça de incêndios florestais; as fontes humanas incluem a queima de carvão, diesel e lenha, a construção e a agricultura.</p>
      <p>As partículas são agrupadas pelo diâmetro. O <b>PM<sub>10</sub></b> tem ${M.PM.pm10} µm ou menos e se aloja no nariz, na garganta e nas vias aéreas superiores. O <b>PM<sub>2.5</sub></b> tem ${M.PM.pm25} µm ou menos e chega fundo nos pulmões, e até no sangue, causando doenças respiratórias e cardíacas.</p>
      <p>A figura as desenha em escala ao lado de um fio de cabelo humano, com cerca de ${M.PM.hair} µm de largura. A seção transversal do cabelo tem ${M.HAIR_PM25} vezes a área da de uma partícula de PM<sub>2.5</sub>, e uma partícula de PM<sub>10</sub> tem ${M.PM10_PM25_VOL} vezes o volume de uma de PM<sub>2.5</sub>.</p>
      <p><b>Névoa seca.</b> As partículas absorvem e espalham a luz solar, então o ar cheio delas parece nebuloso e a visibilidade cai. Também chega menos luz ao solo e às plantas que crescem nele.</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "Partículas em escala e a névoa seca",
  },
  {
    kicker: '7.5', title: "Poluentes do ar em ambientes fechados", sub: "radônio, monóxido de carbono, COVs, chumbo e amianto",
    body: `
      <p class="lede">O ar interior pode ser mais poluído que o exterior: as pessoas passam a maior parte do tempo dentro de casa, e os poluentes se acumulam onde o ar não é renovado.</p>
      <p>As <b>fontes naturais</b> incluem radônio, mofo e poeira. As <b>fontes feitas pelo ser humano</b> incluem o isolamento (amianto em prédios mais antigos), COVs como o formaldeído de móveis, painéis, carpetes e colas, e o chumbo de tintas antigas (proibido em moradias dos EUA em ${M.LEAD_PAINT}) e de canos antigos.</p>
      <p>O <b>monóxido de carbono</b> de fogões, aquecedores e queimas em ambientes fechados é um <b>asfixiante</b>: liga-se à hemoglobina com mais força que o oxigênio, de modo que o sangue transporta menos oxigênio. Não tem cor nem cheiro; um detector o acusa.</p>
      <p>Em países em desenvolvimento, muitas famílias cozinham e se aquecem dentro de casa com lenha, carvão vegetal, esterco ou carvão, com pouca ventilação, enchendo o ar de monóxido de carbono e material particulado. A OMS estima que essa poluição do ar doméstico causou cerca de ${M.WHO_HH.deaths} milhões de mortes por ano em ${M.WHO_HH.year}.</p>
      <p>O <b>radônio-222</b> é um gás radioativo produzido pelo decaimento do urânio em algumas rochas e solos. Ele sobe pelo solo e entra nas casas por rachaduras em fundações e paredes e frestas em torno de canos, ou dissolvido na água de poço. Respirá-lo causa câncer de pulmão: o radônio é a segunda principal causa de câncer de pulmão nos EUA, depois do tabagismo, com cerca de ${k(R.deaths)} mortes por ano. A EPA recomenda corrigir uma casa a partir de ${R.action} pCi/L; o nível médio em ambientes fechados é de ${R.indoor} pCi/L.</p>
      <p>Na figura, o radônio se acumula em um porão até um nível hipotético de ${R.high} pCi/L, ${R.high / R.action} vezes o nível de ação. Então um exaustor puxa o gás do solo de debaixo da laje e o libera acima do telhado, e o nível cai para ${R.low} pCi/L. Vedar rachaduras e ventilar também ajudam.</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "Radônio em um porão",
  },
  {
    kicker: '7.6', title: "Redução dos poluentes do ar", sub: "leis, conservação, combustíveis mais limpos e conversores catalíticos",
    body: `
      <p class="lede">A poluição do ar é reduzida por regulamentação (limites e padrões de emissão), por conservação (usar menos combustível), por combustíveis alternativos e por dispositivos que limpam o escape antes que ele saia de um escapamento ou de uma chaminé.</p>
      <p><b>Regulamentação.</b> A Lei do Ar Limpo (Clean Air Act) define padrões para os poluentes critério. Suas emendas de ${M.CAA_1990} limitaram as emissões de dióxido de enxofre das usinas e permitiram que elas negociassem permissões (cap and trade). <b>Conservação</b>: transporte público, caronas, veículos e edifícios eficientes. <b>Combustíveis alternativos</b>: gás natural, combustíveis com baixo teor de enxofre, eletricidade renovável.</p>
      <p>Um <b>bico com recuperação de vapor</b> em uma bomba de gasolina captura os vapores, COVs, que escapam do tanque de um carro enquanto ele é abastecido.</p>
      <p>Um <b>conversor catalítico</b> fica no escapamento de um veículo. Platina, paládio e ródio revestem uma colmeia de cerâmica de enorme superfície. Nela, o monóxido de carbono, os óxidos de nitrogênio e os hidrocarbonetos não queimados viram dióxido de carbono, nitrogênio, oxigênio e água:</p>
      <table class="data">
        <tr><th>poluente na entrada</th><th>reação no catalisador</th></tr>
        <tr><td>monóxido de carbono</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>óxido nítrico</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>um hidrocarboneto (metano aqui)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>O catalisador acelera as reações sem se consumir. O chumbo o reveste e o arruína, por isso os carros dos EUA fabricados com conversores catalíticos a partir de ${M.UNLEADED} precisavam de gasolina sem chumbo.</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "Um conversor catalítico",
  },
  {
    kicker: '7.6', title: "Limpando uma chaminé", sub: "precipitadores eletrostáticos e lavadores de gases",
    body: `
      <p class="lede">As usinas a carvão limpam seus gases de combustão em etapas antes que saiam pela chaminé.</p>
      <p>Um <b>precipitador eletrostático</b> remove o material particulado usando carga elétrica. Fios dão carga às partículas do gás; placas de carga oposta as atraem. As placas são batidas de tempos em tempos, e a cinza cai em um funil coletor. Os precipitadores removem ${pct(M.ESP.eff)} ou mais do material particulado, mas não os gases.</p>
      <p>Um <b>lavador de gases</b> (scrubber) remove partículas ou gases de uma corrente de escape. Em um <b>lavador úmido</b>, um spray de pasta de calcário absorve o dióxido de enxofre:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>O sulfito de cálcio é oxidado a gesso, que pode ser vendido para placas de parede. Os lavadores úmidos de calcário capturam ${pct(M.ESP.scrub)} ou mais do SO<sub>2</sub>; na figura, ${M.ESP.gas - 1} moléculas de cada ${M.ESP.gas} são capturadas. Um <b>lavador seco</b> pulveriza cal ou calcário em pó seco.</p>
      <p>O enxofre também pode ser reduzido antes da queima, escolhendo carvão com pouco enxofre ou lavando-o. Os óxidos de nitrogênio são reduzidos queimando o combustível a temperaturas mais baixas.</p>
      <p>Nenhum desses dispositivos remove o dióxido de carbono: o CO<sub>2</sub> é o principal produto da queima do carbono, não uma impureza.</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "Um precipitador e um lavador de gases",
  },
  {
    kicker: '7.7', title: "Chuva ácida", sub: "óxidos de enxofre e de nitrogênio voltam como ácido",
    body: `
      <p class="lede">A chuva ácida e a deposição ácida vêm dos óxidos de nitrogênio e dos óxidos de enxofre na atmosfera, de fontes humanas e naturais.</p>
      <p>Os óxidos de nitrogênio vêm de veículos automotores e usinas a carvão; o dióxido de enxofre, principalmente de usinas a carvão. Vulcões e raios contribuem um pouco. No ar, eles reagem com água e oxigênio e formam ácido sulfúrico (H<sub>2</sub>SO<sub>4</sub>) e ácido nítrico (HNO<sub>3</sub>), que caem como chuva, neve e neblina, ou se depositam como partículas secas. Chaminés altas e o vento os levam longe, por isso a deposição ácida afeta principalmente os lugares a favor do vento das usinas a carvão.</p>
      <p><b>Quão ácida.</b> A chuva limpa é levemente ácida, com pH de cerca de ${A.clean}, porque o CO<sub>2</sub> se dissolve e forma ácido carbônico. A chuva abaixo de pH ${A.clean} é chuva ácida. O pH é uma escala logarítmica: a chuva com pH ${A.rain} tem 10<sup>${F(A.clean - A.rain)}</sup>, cerca de ${Math.round(M.H_RATIO)}, vezes a concentração de íons hidrogênio da chuva limpa.</p>
      <p><b>Efeitos.</b> A deposição ácida acidifica solos e lagos. Ela lixivia cálcio e magnésio do solo e libera alumínio, que prejudica as brânquias dos peixes e as raízes das plantas. Muitas espécies não vivem em lagos acidificados: com pH ${A.eggs}, a maioria dos ovos de peixe não consegue eclodir. O ácido também corrói edifícios, estátuas (sobretudo de calcário e mármore) e metais.</p>
      <p><b>A rocha de base importa.</b> O calcário (carbonato de cálcio) neutraliza o ácido, então os lagos sobre ele ficam perto da neutralidade:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>Lagos sobre granito não têm esse tampão. Na tempestade hipotética da figura, o lago de calcário vai de pH ${F(A.limeA)} a ${F(A.limeA - A.dropA)}, enquanto o lago de granito cai de ${F(A.graniteB)} para ${F(A.graniteB - A.dropB)} e perde seus peixes. Lavadores de gases, combustíveis com baixo teor de enxofre e o limite de ${M.CAA_1990} para o SO<sub>2</sub> reduzem a chuva ácida; adicionar cal a um lago trata apenas o sintoma.</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "Chuva ácida em dois lagos",
  },
  {
    kicker: '7.8', title: "Poluição sonora", sub: "decibéis, audição e vida selvagem",
    body: `
      <p class="lede">A <b>poluição sonora</b> é o som em níveis altos o bastante para causar estresse fisiológico e perda auditiva.</p>
      <p><b>Fontes.</b> Nas cidades: transporte (trânsito, aviões, trens), construção e atividades domésticas e industriais.</p>
      <p><b>Decibéis.</b> O nível sonoro é medido em decibéis (dB) em uma escala logarítmica: cada 10 dB a mais é dez vezes a intensidade sonora, e cerca de 3 dB a mais é o dobro. O NIOSH recomenda no máximo ${N.limit} dBA em média por ${N.hours} horas, e metade do tempo para cada ${N.ex} dB acima disso.</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>Distância.</b> O som de uma fonte pequena se espalha sobre uma esfera crescente, então seu nível cai cerca de ${F(M.PER_DOUBLE, 0)} dB cada vez que a distância dobra. Na figura, um martelete pneumático tem ${N.L0} dB a ${N.r0} m (hipotético): seguro por apenas ${Math.round(M.safeHours(N.L0) * 60)} minutos por dia. Ele cai para ${N.limit} dB a ${F(M.R_LIMIT)} m e para ${F(M.level(N.rMax), 0)} dB a ${N.rMax} m.</p>
      <p><b>Efeitos sobre a vida selvagem.</b> O ruído causa estresse nos animais, mascara os sons que eles usam para se comunicar ou caçar (o canto de uma ave, a ecolocalização de um morcego, o chamado de uma baleia), prejudica a audição e pode mudar rotas migratórias. Barreiras ao longo de rodovias, motores mais silenciosos e zoneamento o reduzem.</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "Nível sonoro e distância",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "A queima de carvão libera CO₂, dióxido de enxofre, óxidos de nitrogênio, material particulado e metais tóxicos como o mercúrio.", facts: () => [['from', "combustão do carvão"]] },
  car: { text: "A queima de gasolina ou diesel libera óxidos de nitrogênio, monóxido de carbono, hidrocarbonetos e material particulado.", facts: () => [['from', "combustão de combustível"]] },
  sun1: { text: "A luz solar impulsiona as reações que transformam NO₂ em ozônio a favor do vento: o ozônio é um poluente secundário.", facts: () => [] },
  co2: { text: "Dióxido de carbono: o principal produto da queima de qualquer combustível de carbono. Um poluente primário e um gás de efeito estufa.", facts: () => [['kind', 'primary']] },
  so2: { text: "Dióxido de enxofre, do enxofre do carvão e do diesel. A favor do vento, ele é oxidado a ácido sulfúrico.", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "Óxidos de nitrogênio, do nitrogênio do ar que se combina com o oxigênio nas temperaturas de combustão. Sob a luz solar, levam ao ozônio.", facts: () => [['kind', 'primary'], ['becomes', "O₃, HNO₃"]] },
  co: { text: "Monóxido de carbono, da combustão incompleta. Continua sendo monóxido de carbono: um poluente primário.", facts: () => [['kind', 'primary']] },
  pm: { text: "Material particulado: fuligem, cinzas e gotículas emitidas diretamente.", facts: () => [['kind', 'primary']] },
  sulf: { text: "Gotículas de ácido sulfúrico: SO₂ oxidado em ar úmido. Nunca emitido como tal, portanto um poluente secundário.", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "Ozônio perto do solo: formado a partir de NO₂, oxigênio e luz solar. Um poluente secundário.", facts: () => [['kind', 'secondary'], ['from', "NOₓ, COVs, luz solar"]] },
  light: { text: `A luz solar abaixo de cerca de ${M.WAVE.NO2} nm tem energia suficiente para dividir o NO₂ em NO e um átomo de oxigênio.`, facts: () => [] },
  voc: { text: "Um radical formado a partir de um composto orgânico volátil. Ele entrega um átomo de oxigênio ao NO, formando NO₂ sem consumir ozônio.", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "Sem COVs: o NO₂ se divide, o átomo de O forma ozônio e o NO destrói o ozônio de novo. O ciclo volta ao início sem ganho de ozônio.", facts: () => [["ozônio líquido", '0']] },
  laneB: { text: "Com COVs: o radical, e não o ozônio, converte o NO de volta em NO₂, então cada volta do ciclo deixa uma molécula de ozônio.", facts: () => [["ozônio líquido", "+1 por ciclo"]] },
  dNO: { text: "Óxido nítrico do escapamento dos veículos: mais alto no horário de pico da manhã.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "Dióxido de nitrogênio, formado quando o NO reage com o oxigênio: atinge o pico algumas horas depois do NO.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "Ozônio: formado a partir do NO₂ sob a luz solar, atinge o pico no meio da tarde e cai depois do anoitecer.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `O padrão de ozônio da EPA: ${M.O3_STD} ppb em média de 8 horas.`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "A luz solar impulsiona a formação de ozônio, então ele sobe ao longo do dia e cai depois do pôr do sol.", facts: () => [] },
  normal: { text: `O perfil normal: o ar esfria cerca de ${I.lapse} °C a cada quilômetro de altura.`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "A temperatura agora. Onde ela se inclina para a direita conforme a altura aumenta, o ar esquenta para cima: uma inversão.", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "Uma cidade em um vale: as colinas impedem que o ar frio escoe, então as inversões são comuns.", facts: () => [] },
  warm: { text: "A camada quente sobre o ar mais frio: uma tampa que o ar mais frio e denso de baixo não consegue atravessar.", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "Ar frio e denso no chão, resfriado pelo solo numa noite limpa e calma.", facts: () => [] },
  smoke: { text: "A fumaça só sobe enquanto está mais quente que o ar ao redor; sob a tampa, ela se espalha para os lados e fica.", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "Um fio de cabelo humano, desenhado na mesma escala das partículas.", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "MP₁₀: partículas inaláveis de até 10 µm, como poeira e pólen. Alojam-se no nariz, na garganta e nas vias aéreas superiores.", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "MP₂.₅: partículas finas de até 2.5 µm, em sua maioria da combustão. Chegam às partes mais profundas dos pulmões.", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["área do cabelo sobre isto", `${M.HAIR_PM25}`]] },
  haze: { text: "Partículas suspensas no ar (fora de escala). Absorvem e espalham a luz, o que vemos como neblina seca.", facts: () => [] },
  beam: { text: "Luz solar. Um raio que encontra uma partícula é desviado em uma nova direção.", facts: () => [] },
  rock: { text: "O granito e alguns folhelhos contêm traços de urânio, cujo decaimento forma rádio e depois radônio.", facts: () => [["meia-vida do radônio", `${R.half} days`]] },
  soil: { text: "O radônio é um gás, então sobe pelos poros do solo.", facts: () => [] },
  house: { text: "A pressão do ar em uma casa costuma ser um pouco menor que a do solo, então o gás do solo é puxado para dentro.", facts: () => [] },
  crack: { text: "Rachaduras na laje e nas paredes e frestas em volta dos canos deixam o radônio entrar no porão.", facts: () => [] },
  stove: { text: "Monóxido de carbono da combustão incompleta em fogões, fornalhas e aquecedores: um asfixiante.", facts: () => [] },
  sofa: { text: "Formaldeído e outros COVs evaporam de colas, madeira prensada, estofados e carpetes.", facts: () => [] },
  paint: { text: "O chumbo em tintas e canos antigos prejudica o sistema nervoso, sobretudo em crianças.", facts: () => [["proibido em moradias nos EUA", `${M.LEAD_PAINT}`]] },
  insul: { text: "Fibras de amianto de isolantes e pisos antigos causam asbestose e câncer de pulmão quando inaladas.", facts: () => [] },
  fan: { text: "Despressurização sob a laje: um cano e um ventilador puxam o gás do solo de baixo da laje e o liberam acima do telhado.", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "Radônio-222: incolor, inodoro e radioativo. Quando inalado, seu decaimento danifica o tecido pulmonar.", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["nível de ação", `${R.action} pCi/L`]] },
  conv: { text: "O conversor catalítico: uma carcaça de aço em torno do catalisador, entre o motor e o escapamento.", facts: () => [] },
  honey: { text: "Uma colmeia de cerâmica revestida de platina, paládio e ródio. Seus muitos canais dão ao gás de escape uma enorme superfície para reagir.", facts: () => [['catalysts', "Pt, Pd, Rh"]] },
  catIn: { text: "Do motor: monóxido de carbono, óxido nítrico e hidrocarbonetos não queimados.", facts: () => [] },
  catOut: { text: "Para o escapamento: dióxido de carbono, nitrogênio, oxigênio e vapor de água.", facts: () => [] },
  esp: { text: "O precipitador: fios carregam as partículas e as placas de carga oposta as coletam.", facts: () => [["material particulado removido", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "As placas coletoras atraem as partículas carregadas. Batidas derrubam a camada de cinzas no funil.", facts: () => [] },
  dust: { text: "Cinza volante: as partículas nos gases da chaminé da queima de carvão.", facts: () => [] },
  scrubber: { text: "O lavador de gases úmido: o gás sobe por uma névoa de calcário em suspensão, que absorve o SO₂.", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "Gotas de água com calcário em pó (carbonato de cálcio).", facts: () => [] },
  so2s: { text: "Dióxido de enxofre do enxofre do carvão. A maior parte é capturada; um pouco passa.", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "A chaminé libera o que sobra: sobretudo CO₂, vapor de água e nitrogênio.", facts: () => [] },
  plantA: { text: "Uma usina termelétrica a carvão: a principal fonte de SO₂ e uma grande fonte de NOₓ.", facts: () => [] },
  cloud: { text: "Nas nuvens, SO₂ e NO₂ reagem com água e oxigênio e formam ácidos sulfúrico e nítrico.", facts: () => [] },
  rain: { text: "Chuva ácida: abaixo de pH 5.6, o pH da chuva em equilíbrio com o CO₂.", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] acima da chuva limpa", `cerca de ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "Um lago sobre calcário: o carbonato de cálcio dissolvido neutraliza o ácido.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "Um lago sobre granito: pouco efeito tampão, então o ácido reduz seu pH.", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "Rocha-base de calcário: carbonato de cálcio, que reage com o ácido e o neutraliza.", facts: () => [] },
  granite: { text: "Rocha-base de granito: intemperiza devagar e libera quase nenhum carbonato para tamponar o ácido.", facts: () => [] },
  fishA: { text: "Peixes no lago de calcário: a água permanece quase neutra.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "Peixes no lago de granito: à medida que o pH cai, espécies são perdidas e, abaixo de cerca de pH 5, a maioria dos ovos de peixe não eclode.", facts: s => [['pH', ph(M.lakeB(s.c))], ["peixes restantes", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `Uma fonte barulhenta: ${N.L0} dB a ${N.r0} m neste exemplo.`, facts: () => [["exposição segura", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "Frentes de onda se espalhando a partir da fonte. A mesma energia sonora cobre uma área maior à medida que avança, então o som fica mais baixo mais longe.", facts: () => [["a cada duplicação", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "Nível sonoro em função da distância, com a distância dobrando a cada passo: uma reta que cai cerca de 6 dB por passo.", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `O limite recomendado pelo NIOSH: ${N.limit} dBA por ${N.hours} horas. Dentro da região vermelha, o nível está acima dele.`, facts: () => [["atingido em", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "Um ouvinte se afastando da fonte.", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["seguro por", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} h ou mais`]]; } },
  bird: { text: "Um pássaro canoro: o ruído do tráfego e das máquinas encobre seu canto, então parceiros e rivais o ouvem pior.", facts: () => [['distance', `${N.bird} m`], ["ruído ali", `${F(M.level(N.bird), 0)} dB`]] },
};

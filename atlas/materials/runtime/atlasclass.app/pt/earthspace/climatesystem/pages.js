// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Clima e ciclo do carbono", sub: "o que define a temperatura da Terra e o que a muda",
    body: `      <p class="lede">O clima da Terra é definido por um equilíbrio: energia que chega como luz solar e energia que sai como calor. Tudo o que muda esse equilíbrio, do formato da órbita da Terra aos gases do seu ar, muda o clima.</p>
      <p>A figura mostra o equilíbrio. A luz solar chega; cerca de ${pc(M.ALBEDO)} é refletido de volta; o resto aquece o solo, que irradia calor como infravermelho. Os gases do ar absorvem boa parte desse infravermelho e devolvem uma parte para baixo, mantendo a superfície bem mais quente do que seria de outra forma.</p>
      <p>Este capítulo calcula o balanço, acompanha o carbono pelo ar, oceanos, plantas e rochas, examina o que mudou o clima no passado, lê o registro do dióxido de carbono desde 1959 e termina com o modo como os cientistas preveem o clima até 2100.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "Balanço de energia da Terra",
  },
  {
    kicker: '7.1', title: "Balanço de energia da Terra", sub: "luz solar que entra, calor que sai e o efeito estufa",
    body: `      <p class="lede">À distância da Terra, a luz solar traz ${k(M.SOLAR)} W/m² a uma superfície voltada para o Sol. A Terra a intercepta num disco de área πR², mas a distribui por uma esfera em rotação de área 4πR², então a média sobre toda a superfície é um quarto:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>Refletida.</b> Nuvens, gelo, neve e solo claro refletem cerca de ${pc(M.ALBEDO)} dela (o <b>albedo</b> da Terra). O resto é absorvido:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>Irradiada.</b> Um corpo quente irradia energia como σT⁴ (a lei de Stefan–Boltzmann). Se a Terra não tivesse atmosfera, ela esquentaria até irradiar exatamente o que absorve:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>O efeito estufa.</b> A superfície média da Terra está a cerca de ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C), cerca de ${k(M.GREENHOUSE)} °C mais quente. A luz solar atravessa o ar, mas o infravermelho emitido pelo solo é absorvido pelos <b>gases do efeito estufa</b> (vapor de água, dióxido de carbono, metano, óxido nitroso), que reemitem parte dele para baixo (as setas azuis). A superfície esquenta até que o calor que escapa para o espaço volte a igualar a luz solar absorvida.</p>
      <p><b>Fora de equilíbrio.</b> Acrescentar gases do efeito estufa retém um pouco mais de calor, de modo que a Terra agora absorve um pouco mais do que irradia, perto de 1 W/m² em média. Cerca de 90% dessa energia extra vai para os oceanos.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "Balanço de energia da Terra",
  },
  {
    kicker: '7.2', title: "O ciclo do carbono", sub: "onde o carbono fica armazenado e como ele se move",
    body: `      <p class="lede">O carbono circula entre a <b>atmosfera</b>, a <b>biosfera</b>, a <b>hidrosfera</b> e a <b>geosfera</b>. A figura desenha cada reservatório como um cubo cujo volume corresponde ao carbono que ele contém (bilhões de toneladas de carbono, GtC; IPCC AR6, arredondado).</p>
      <table class="data">
        <tr><th>reservatório</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>Os fluxos naturais são grandes, mas equilibrados.</b> As plantas absorvem cerca de ${M.NATURAL.photosynthesis} GtC por ano pela fotossíntese, e a respiração e a decomposição devolvem quase o mesmo. O oceano absorve e libera cerca de ${M.NATURAL.oceanSwap} GtC por ano. Ao longo de milhões de anos, o intemperismo das rochas e o soterramento de conchas de carbonato levam carbono para a geosfera, e os vulcões o devolvem.</p>
      <p><b>Os humanos acrescentam um fluxo de mão única.</b> Em 2023, a queima de combustíveis fósseis liberou ${M.HUMAN.fossil} GtC (cerca de ${k(M.HUMAN.fossil * M.CO2_GTC)} bilhões de toneladas de CO₂), e o desmatamento mais ${M.HUMAN.landUse} GtC (Global Carbon Budget 2024). Para onde foram os ${F(M.EMITTED)} GtC?</p>
      <table class="data">
        <tr><th>sumidouro</th><th>GtC</th><th>parcela</th></tr>
        <tr><td>ficou no ar</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>foi para o oceano</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>foi para plantas e solos terrestres</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>Cada parte por milhão de CO₂ no ar equivale a cerca de ${M.PPM_GTC} GtC, então os ${M.SINKS.air} GtC que ficaram o elevaram em</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>O carbono que o oceano absorve forma ácido carbônico: a água superficial do mar ficou cerca de 0.1 unidade de pH mais ácida desde antes da indústria, o que dificulta para corais e moluscos a construção de suas conchas.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "Os reservatórios de carbono, em escala",
  },
  {
    kicker: '7.3', title: "Por que o clima muda", sub: "órbitas, o Sol, vulcões e gases do efeito estufa",
    body: `      <p class="lede">Tudo o que muda a quantidade de luz solar que a Terra absorve, ou a quantidade de calor que escapa, muda o clima. As causas atuam em escalas de tempo muito diferentes.</p>
      <p><b>A órbita da Terra</b> (dezenas a centenas de milhares de anos). Três ciclos lentos, os <b>ciclos de Milankovitch</b>, mudam como a luz solar se distribui entre as estações e as latitudes (a figura, desenhada com exagero):</p>
      <table class="data">
        <tr><th>ciclo</th><th>o que muda</th><th>variação</th><th>a cada cerca de</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} anos</td></tr>`).join('')}
      </table>
      <p>Eles marcaram o ritmo das eras glaciais. No último máximo glacial, há cerca de ${k(M.LGM.kyr * 1000)} anos, a Terra era em média cerca de ${M.LGM.colder} °C mais fria e o nível do mar estava cerca de ${M.LGM.sea} m mais baixo. O ar preso no gelo da Antártida mostra o CO₂ oscilando entre cerca de ${M.ICE_CORE.lo} ppm nas eras glaciais e ${M.ICE_CORE.hi} ppm nos períodos quentes ao longo de ${k(M.ICE_CORE.kyr * 1000)} anos. A órbita iniciava cada mudança e o CO₂ a amplificava: uma retroalimentação.</p>
      <p><b>O Sol</b> (de anos a bilhões de anos). Sua emissão varia cerca de 0.1% ao longo do ciclo de manchas solares de 11 anos. Ao longo de bilhões de anos, ele ficou cerca de 30% mais brilhante.</p>
      <p><b>Vulcões</b> (um ou dois anos). Grandes erupções lançam gotículas de enxofre na estratosfera que refletem a luz solar: depois do Monte Pinatubo, em 1991, a Terra esfriou cerca de 0.5 °C por mais ou menos um ano.</p>
      <p><b>Placas e vida</b> (milhões de anos ou mais). A movimentação dos continentes muda as correntes oceânicas e onde o gelo pode se formar; a formação de montanhas acelera o intemperismo, que retira CO₂ do ar.</p>
      <p><b>Gases do efeito estufa</b> (décadas a milênios). Desde os anos 1800, o aumento do CO₂ e de outros gases pela atividade humana tornou-se a principal causa da mudança.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "A órbita e o eixo da Terra, mudando lentamente",
  },
  {
    kicker: '7.4', title: "O registro do dióxido de carbono", sub: "a curva de Keeling, de 1959 até hoje",
    body: `      <p class="lede">Em 1958, Charles David Keeling começou a medir o dióxido de carbono em Mauna Loa, um vulcão do Havaí, longe de cidades e florestas. As medições continuam até hoje (NOAA). A figura as desenha.</p>
      <table class="data">
        <tr><th>ano</th><th>CO₂ (ppm, média anual)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>Uma subida, e ela está acelerando.</b> O CO₂ subiu ${F(M.RISE)} ppm de ${M.MLO[0][0]} a ${M.MLO[2][0]}:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>Antes da indústria, ele era de cerca de ${M.PRE} ppm (pelos testemunhos de gelo), então o ar agora contém cerca de ${pc(M.MLO[2][1] / M.PRE - 1)} a mais de CO₂, mais do que em qualquer momento dos ${k(M.ICE_CORE.kyr * 1000)} anos do registro dos testemunhos de gelo.</p>
      <p><b>Um dente de serra anual.</b> Em cada primavera e verão, as florestas do Hemisfério Norte crescem e retiram CO₂ do ar; em cada outono e inverno, a decomposição o libera. O nível atinge o pico por volta de maio e cai por volta de setembro, oscilando cerca de ${2 * M.SEASON} ppm: o planeta respirando.</p>
      <p><b>Como sabemos que vem dos combustíveis fósseis.</b> O carbono fóssil tem milhões de anos, então perdeu todo o seu carbono-14 radioativo, e as plantas preferiam o carbono-12, mais leve, ao formá-lo. À medida que o CO₂ subiu, a proporção de carbono-14 e de carbono-13 no ar caiu, como prevê a queima de carbono fóssil. O oxigênio do ar também está diminuindo um pouco, pois a queima o consome.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "A curva de Keeling",
  },
  {
    kicker: '7.5', title: "Prevendo o clima", sub: "modelos, cenários e o que eles projetam",
    body: `      <p class="lede">Um <b>modelo climático</b> divide a atmosfera, os oceanos, o gelo e a terra numa grade 3-D e avança as leis da física no tempo: energia, movimento, água, carbono. Os cientistas testam os modelos rodando-os sobre o passado e comparando com o que foi medido.</p>
      <p><b>O que já aconteceu.</b> Em ${M.OBS.span}, a superfície da Terra estava cerca de ${M.OBS.warm} °C mais quente do que em 1850–1900, e o nível do mar subiu cerca de ${M.OBS.sea} m de 1901 a 2018, com a expansão da água do oceano e o derretimento de geleiras e mantos de gelo (IPCC AR6).</p>
      <p><b>O que pode acontecer.</b> O futuro depende sobretudo de quanto mais CO₂ será emitido, então os modelos são rodados sob <b>cenários</b>. As melhores estimativas de aquecimento até 2081–2100 (a figura; curvas esquemáticas):</p>
      <table class="data">
        <tr><th>cenário</th><th>emissões</th><th>aquecimento (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>Cada estimativa tem uma faixa de incerteza, principalmente porque não se sabe ao certo com que intensidade as nuvens e outras retroalimentações respondem. Seja qual for o cenário, o nível do mar continua subindo por séculos, enquanto o oceano profundo esquenta devagar e os mantos de gelo reagem.</p>
      <p><b>Usando as previsões.</b> As previsões ajudam as comunidades a planejar: muros de contenção mais altos, culturas adequadas a verões mais quentes, reservatórios de água para secas mais longas. O Acordo de Paris de 2015 fixou a meta de manter o aquecimento bem abaixo de 2 °C e buscar 1.5 °C (as linhas tracejadas).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "Aquecimento até 2100 em três futuros",
  },
];

const B = () => [["entrada, em média", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "A Terra absorve a luz solar e irradia a mesma energia de volta como infravermelho.", facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "A atmosfera: quase transparente à luz solar, mas os gases do efeito estufa nela absorvem o infravermelho.", facts: () => [["aquecimento que causa", `cerca de ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "A luz solar incide na seção transversal da Terra, um disco de área πR², mas se distribui por toda a esfera, 4πR².", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "A luz solar chegando à Terra.", facts: () => [["na Terra", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "A parcela da luz solar refletida direto de volta ao espaço: o albedo da Terra.", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "Infravermelho irradiado pela superfície quente. No equilíbrio, ele leva embora tanta energia quanto a Terra absorve.", facts: () => [["sem ar", `${k(M.T_BARE)} K`]] },
  backrad: { text: "Infravermelho absorvido pelos gases do efeito estufa e reemitido para baixo. Ele mantém a superfície mais quente.", facts: () => [["aquecimento pelo efeito estufa", `cerca de ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: um reservatório de carbono.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "Trocas naturais: fotossíntese e respiração, e o oceano absorvendo e liberando CO₂. Cada uma é aproximadamente equilibrada.", facts: () => [['photosynthesis', `cerca de ${M.NATURAL.photosynthesis} GtC/ano`], ["oceano ⇄ ar", `cerca de ${M.NATURAL.oceanSwap} GtC/ano`]] },
  human: { text: "Carbono dos combustíveis fósseis e do desmatamento. Cerca de metade fica no ar; o oceano e a terra absorvem o resto.", facts: () => [["liberado (2023)", `${F(M.EMITTED)} GtC`], ["ficou no ar", pc(M.AIRBORNE)], ["aumento do CO₂", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "O Sol, em um dos focos da órbita elíptica da Terra.", facts: () => [] },
  ecc: { text: "Excentricidade: o quanto a órbita é alongada. Desenhada muito mais alongada do que jamais fica.", facts: () => [['range', M.MILANK[0].range], ['cycle', `cerca de ${M.MILANK[0].period.toLocaleString('en-US')} anos`]] },
  earth3: { text: "A Terra. Suas estações vêm da inclinação, não da distância ao Sol.", facts: () => [] },
  tilt: { text: "Obliquidade: a inclinação do eixo da Terra. Mais inclinação significa verões mais quentes e invernos mais frios. Desenhada 5× mais inclinada do que realmente varia.", facts: s => [["inclinação atual (figura)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "Precessão: o eixo oscila devagar descrevendo um círculo, mudando qual estação cai quando a Terra está mais perto do Sol.", facts: () => [['cycle', `cerca de ${M.MILANK[2].period.toLocaleString('en-US')} anos`]] },
  // 7.4
  trend: { text: "A média anual em Mauna Loa (NOAA), como uma curva suave por três de suas médias anuais.", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "O CO₂ ao longo das estações: sobe no inverno, desce no verão, e aumenta ano após ano (oscilação sazonal esquemática).", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "Aquecimento observado desde 1850–1900 (suavizado, forma esquemática).", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["aquecimento até 2081–2100", `${s.warm} °C`]] }])),
  paris: { text: "A meta do Acordo de Paris: bem abaixo de 2 °C, buscando 1.5 °C.", facts: () => [] },
};

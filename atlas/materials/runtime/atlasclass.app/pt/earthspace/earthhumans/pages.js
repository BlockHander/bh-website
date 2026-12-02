// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "A Terra e a atividade humana", sub: "recursos, riscos e como viver de forma sustentável",
    body: `      <p class="lede">As pessoas dependem da Terra para água, solo, combustível e metais, convivem com seus terremotos, enchentes e tempestades e a modificam em troca. Em ${M.POP[2][0]}, a população mundial passou de ${M.POP[2][1]} bilhões.</p>
      <p>A figura corta uma paisagem ao meio para mostrar o que atrai as pessoas a um lugar: um rio para água e transporte, solo fértil na planície de inundação, água subterrânea embaixo, carvão e minérios de metal nas rochas.</p>
      <p>Este capítulo examina como recursos e riscos moldam onde as pessoas vivem, como comparar diferentes fontes de energia, como modelar se o uso de um recurso pode durar e como as pessoas reduziram seu impacto sobre os sistemas da Terra.</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "Perto de que as pessoas se estabelecem",
  },
  {
    kicker: '8.1', title: "Os recursos moldam onde vivemos", sub: "água, solo, energia e minerais",
    body: `      <p class="lede">Os <b>recursos naturais</b> são materiais que as pessoas retiram da Terra. Alguns são <b>renováveis</b> na escala de tempo humana (água doce, solo, madeira, peixes, luz solar, vento); outros são <b>não renováveis</b>, formados ao longo de milhões de anos (carvão, petróleo, gás natural, minérios de metal).</p>
      <p><b>Primeiro a água e o solo.</b> As primeiras cidades cresceram às margens de rios: o Nilo, o Tigre e o Eufrates, o Indo, o Rio Amarelo. Os rios davam água doce e transporte, e suas cheias depositavam solo fértil (a camada escura na figura). Os solos vulcânicos também são férteis, e é por isso que as fazendas se aglomeram nas encostas de vulcões ativos.</p>
      <p><b>Os recursos são distribuídos de forma desigual</b> porque a geologia que os forma é desigual. O carvão se formou de plantas de pântano soterradas em certos lugares e épocas; o petróleo e o gás, de plâncton marinho soterrado em bacias sedimentares. Muitos minérios de metal, como cobre e ouro, foram concentrados por fluidos quentes em torno do magma nos limites de placas, então as cidades mineiras se agrupam em cadeias de montanhas. A água subterrânea se acumula em camadas porosas de rocha chamadas <b>aquíferos</b>.</p>
      <p><b>Usá-los muda a terra.</b> Bombear um aquífero mais depressa do que a chuva o reabastece baixa o lençol freático e pode fazer o solo afundar. A mineração deixa cavas e rejeitos de rocha; represar um rio retém o sedimento que antes renovava sua planície de inundação.</p>
      <p><b>Convivendo com os riscos.</b> Os mesmos lugares que atraem as pessoas podem ser perigosos: planícies férteis inundam, as costas enfrentam tempestades e mares em elevação, as encostas vulcânicas entram em erupção. Onde as pessoas se estabelecem é uma escolha entre recursos e risco (página 8.2).</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "Perto de que as pessoas se estabelecem",
  },
  {
    kicker: '8.2', title: "Riscos naturais", sub: "terremotos, erupções, enchentes e tempestades",
    body: `      <p class="lede">Um <b>risco natural</b> vira desastre quando atinge um lugar onde há gente. Os riscos não podem ser impedidos, mas seu perigo pode ser reduzido por onde e como as pessoas constroem.</p>
      <p><b>Medindo terremotos.</b> A <b>magnitude</b> de um terremoto é uma escala logarítmica. Cada passo inteiro significa cerca de ${M.AMP_STEP}× o movimento do solo num sismograma e cerca de ${k(M.ENERGY_STEP)}× a energia liberada (os cubos, cada um com cerca de ${k(M.ENERGY_STEP)} vezes o volume do anterior):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>O sismograma da figura mostra isso: uma magnitude 6 mal se mexe numa escala em que a magnitude 8 oscila para fora do gráfico. No mundo há cerca de ${M.PER_YEAR.m7} terremotos de magnitude 7 ou mais por ano, e cerca de ${M.PER_YEAR.m8} de magnitude 8 ou mais. O maior já registrado foi ${M.QUAKES[0].name} (magnitude ${M.QUAKES[0].m}); o terremoto de ${M.QUAKES[1].name} (magnitude ${M.QUAKES[1].m}) causou um tsunami que matou cerca de 18,000 pessoas.</p>
      <p><b>Onde os riscos atingem</b> segue os sistemas do planeta. A maioria dos terremotos e vulcões fica nos limites de placas (capítulo 5). Os furacões se formam sobre oceanos tropicais quentes. As enchentes seguem chuvas fortes e o degelo nos vales dos rios.</p>
      <p><b>Reduzindo o perigo.</b> Normas de construção e isoladores de base mantêm os edifícios de pé nos terremotos. Mapas de risco mantêm as casas longe de planícies de inundação e falhas. Sistemas de alerta (sismômetros, boias de tsunami, rastreamento de tempestades por satélite) dão tempo para evacuar.</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "Terremotos de magnitude 6, 7 e 8",
  },
  {
    kicker: '8.3', title: "Pesando as escolhas de energia", sub: "custos, benefícios e riscos",
    body: `      <p class="lede">Toda forma de gerar eletricidade tem custos, benefícios e riscos. Compará-las com justiça significa contar a vida inteira de cada fonte: extrair ou cultivar o combustível, construir a usina, operá-la e limpar depois.</p>
      <p><b>Gases do efeito estufa ao longo de todo o ciclo de vida</b> (IPCC AR5, mediana em gramas de CO₂ equivalente por kWh de eletricidade; a figura):</p>
      <table class="data">
        <tr><th>fonte</th><th>g de CO₂e por kWh</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>Para uma casa hipotética que usa ${k(M.HOME_KWH)} kWh por ano, a eletricidade do carvão lançaria no ar cerca de ${F(M.homeTonnes(L.coal.g))} toneladas de CO₂ equivalente, e a eólica cerca de ${F(M.homeTonnes(L.wind.g), 2)} toneladas:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>Outras coisas a pesar.</b> Queimar carvão também libera enxofre, fuligem e mercúrio, que prejudicam a saúde. O gás natural queima mais limpo, mas vaza metano. O sol e o vento são limpos, mas variam com o tempo, então precisam de armazenamento ou reserva. A hidrelétrica inunda vales e bloqueia os peixes. A energia nuclear funciona de modo constante, com pouco carbono, mas deixa resíduos radioativos que precisam ser guardados por milhares de anos. A mineração de metais e combustíveis perturba a terra em toda fonte.</p>
      <p><b>Uma boa solução de projeto</b> declara seus critérios (custo, confiabilidade, segurança, impacto ambiental) e suas restrições, e compara as opções com todos eles, não só com um.</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "Emissões do ciclo de vida da eletricidade",
  },
  {
    kicker: '8.4', title: "Modelando a sustentabilidade", sub: "este uso de um recurso pode durar?",
    body: `      <p class="lede">O uso de um recurso é <b>sustentável</b> se pode continuar indefinidamente sem esgotar o recurso. Um modelo de computador pode testar isso antes que o recurso acabe.</p>
      <p><b>A figura é uma simulação</b> de uma pescaria, com números inventados. O mar comporta no máximo ${M.FISH.K} mil toneladas de peixe. A cada ano, o estoque cresce</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>o que é pouco quando há poucos peixes para se reproduzir, e pouco de novo quando o mar está quase cheio. É maior na metade da capacidade, quando os peixes repõem</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>Esse é o máximo que se pode pescar ano após ano. O modelo subtrai a captura de cada ano e avança um ano de cada vez:</p>
      <ul>
        <li><b>Captura de ${M.FISH.low} por ano</b> (azul): o estoque cai até que seu crescimento iguale a captura e depois se estabiliza perto de ${k(M.settle(M.FISH.low))} mil toneladas. Sustentável.</li>
        <li><b>Captura de ${M.FISH.high} por ano</b> (vermelho): a captura é sempre maior do que os peixes conseguem repor, então o estoque encolhe cada vez mais depressa e acaba no ano ${M.collapseYear}.</li>
      </ul>
      <p>Isso aconteceu de verdade: a pesca do bacalhau em Grand Banks, ao largo da Terra Nova, colapsou e foi fechada em 1992. O mesmo raciocínio vale para a água subterrânea, o solo e as florestas. O crescimento da população aumenta a demanda: havia ${M.POP[0][1]} bilhões de pessoas por volta de ${M.POP[0][0]}, ${M.POP[1][1]} bilhões em ${M.POP[1][0]} e ${M.POP[2][1]} bilhões em ${M.POP[2][0]} (ONU).</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "Uma pescaria, simulada",
  },
  {
    kicker: '8.5', title: "Reduzindo nosso impacto", sub: "como a camada de ozônio está se recuperando",
    body: `      <p class="lede">A atividade humana muda os sistemas da Terra, e as pessoas podem mudar de rumo. A camada de ozônio é o sucesso mais claro.</p>
      <p><b>O problema.</b> O ozônio no alto da estratosfera absorve a maior parte da luz ultravioleta nociva do Sol. Substâncias chamadas <b>CFCs</b>, usadas em geladeiras e aerossóis, sobem até lá, onde a luz solar as quebra e libera cloro. Cada átomo de cloro pode destruir milhares de moléculas de ozônio. Em 1985, cientistas relataram um profundo “buraco” sazonal de ozônio sobre a Antártida.</p>
      <p><b>A solução.</b> Em ${M.MONTREAL}, o <b>Protocolo de Montreal</b> começou a eliminar os CFCs, e todos os países do mundo já o assinaram. O cloro na estratosfera atingiu o pico no fim da década de 1990 e está caindo devagar, porque os CFCs duram décadas no ar (a figura; esquemática). Espera-se que a camada de ozônio volte ao estado de 1980 por volta de ${M.RECOVER.rest} na maior parte do mundo, ${M.RECOVER.arctic} sobre o Ártico e ${M.RECOVER.antarctic} sobre a Antártida (WMO/UNEP, 2022).</p>
      <p><b>Outros sucessos.</b> Filtros nas usinas e limites às emissões de enxofre reduziram a chuva ácida na América do Norte e na Europa. Tirar o chumbo da gasolina reduziu o chumbo no sangue das crianças. O reflorestamento, motores mais limpos e a reciclagem também reduzem impactos.</p>
      <p><b>Os sistemas estão ligados</b>. Uma mudança num sistema se propaga pelos outros: os CFCs (feitos pelas pessoas) reduziram o ozônio na atmosfera, deixando mais ultravioleta chegar aos seres vivos na biosfera. O dióxido de carbono da queima de combustíveis fósseis aquece a atmosfera, acidifica a hidrosfera e muda onde plantas e animais podem viver. Modelos e medições dessas ligações mostram quais soluções vão funcionar.</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "O buraco de ozônio abrindo e fechando",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "Uma paisagem cortada ao meio: montanhas, um vale com rio e a costa.", facts: () => [] },
  soil: { text: "Solo de planície de inundação, renovado por cada cheia: terreno fértil para fazendas.", facts: () => [] },
  aquifer: { text: "Um aquífero: rocha porosa cujos poros guardam água subterrânea.", facts: () => [] },
  seam: { text: "Carvão: os restos de plantas de pântano, soterrados e prensados ao longo de milhões de anos. Não renovável.", facts: () => [] },
  ore: { text: "Minério de metal, concentrado por fluidos quentes em torno de magma antigo. Não renovável.", facts: () => [] },
  ocean: { text: "A costa: pesca, portos e comércio, e tempestades e mares em elevação.", facts: () => [] },
  town: { text: "Uma cidade onde os recursos se encontram: água doce, solo fértil, um caminho até o mar.", facts: () => [] },
  river: { text: "Um rio: água, transporte, energia e cheias férteis, e o perigo das enchentes.", facts: () => [] },
  well: { text: "Um poço retirando água subterrânea. Bombear mais depressa do que a chuva reabastece o aquífero baixa o lençol freático.", facts: () => [] },
  // 8.2
  seismo: { text: "O mesmo sismômetro registrando terremotos de magnitude 6, 7 e 8: cada passo oscila 10 vezes mais.", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `Energia liberada por um terremoto de magnitude ${m}, desenhada como um volume.`, facts: () => [["em relação à magnitude 6", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}: emissões de gases do efeito estufa no ciclo de vida, da construção da usina e da obtenção do combustível até a operação e o desmonte.`, facts: () => [["g de CO₂e por kWh", `${l.g}`], ["casa hipotética", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "Emissões medianas do ciclo de vida (IPCC AR5 WG3, Anexo III).", facts: () => [] },
  // 8.4
  capacity: { text: "O máximo de peixes que o mar comporta (número inventado).", facts: () => [['capacity', `${M.FISH.K} mil t`]] },
  gentle: { text: "Pescar menos do que o estoque consegue repor: ele se estabiliza.", facts: s => [['catch', `${M.FISH.low} por ano`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "Pescar mais do que o estoque jamais consegue repor: ele colapsa.", facts: s => [['catch', `${M.FISH.high} por ano`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["acaba no ano", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "Cloro dos CFCs na estratosfera (forma esquemática): subiu até o fim da década de 1990 e está caindo devagar.", facts: () => [['peak', "fim da década de 1990"]] },
  protocol: { text: "O Protocolo de Montreal, assinado em 1987, eliminou os CFCs no mundo todo.", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "O ozônio na estratosfera sobre a Antártida, que absorve a luz ultravioleta nociva.", facts: () => [] },
  hole: { text: "O buraco de ozônio que se abre a cada primavera antártica (tamanho esquemático).", facts: () => [["de volta aos níveis de 1980", `about ${M.RECOVER.antarctic}`]] },
};

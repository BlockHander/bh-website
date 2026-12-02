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
    kicker: "Capítulo 6", title: "Água, rocha e retroalimentações", sub: "como a água molda o planeta e como os sistemas da Terra reagem",
    body: `      <p class="lede">A superfície da Terra é moldada por quatro sistemas que interagem: a rocha da <b>geosfera</b>, a água da <b>hidrosfera</b>, o ar da <b>atmosfera</b> e a vida da <b>biosfera</b>. A água os une.</p>
      <p>A figura mostra uma pequena maneira disso. A água se infiltra numa fenda da rocha. Quando congela, ela se expande e alarga a fenda; descongela, se infiltra mais fundo e congela de novo. Ao longo de muitos invernos, essa <b>gelifração</b> racha blocos de rocha e forma encostas de rocha quebrada ao pé dos penhascos.</p>
      <p>Este capítulo começa pelas propriedades que tornam a água tão incomum, acompanha-a enquanto ela quebra a rocha, carrega sedimentos e circula entre oceano, ar, gelo e solo, e termina com as <b>retroalimentações</b>: como uma mudança num sistema pode desencadear mudanças nos outros que amplificam ou amortecem a primeira.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "Gelifração",
  },
  {
    kicker: '6.1', title: "As propriedades incomuns da água", sub: "por que o gelo flutua e os oceanos estabilizam o clima",
    body: `      <p class="lede">Uma molécula de água é angular, com a extremidade do oxigênio levemente negativa e as do hidrogênio levemente positivas, então as moléculas de água se atraem por <b>ligações de hidrogênio</b>. Quase todo o comportamento incomum da água vem daí.</p>
      <p><b>O gelo flutua.</b> A maioria das substâncias é mais densa no estado sólido. A água é mais densa como líquido a 4 °C (a curva). Ao congelar, as ligações de hidrogênio prendem as moléculas numa rede aberta, e a mesma massa passa a ocupar cerca de ${pc(M.EXPAND)} a mais de espaço. O gelo (${M.ICE} g/cm³) flutua com cerca de ${pc(M.SUNK_FRESH)} dele abaixo da superfície na água doce (cerca de ${pc(M.SUNK_SEA)} na água do mar). Os lagos congelam de cima para baixo, e o gelo isola a água embaixo, então a vida sobrevive ao inverno.</p>
      <p><b>A água armazena calor.</b> Seu calor específico é ${M.CP.water} J/(g·°C), cerca de ${F(M.CP_RATIO)} vezes o do granito (${M.CP.granite}). A mesma luz solar aquece a rocha cinco vezes mais do que a água, então os oceanos esquentam e esfriam devagar e os climas costeiros são mais amenos que os do interior. Derreter gelo exige ${M.LATENT.melt} J/g e evaporar água, ${k(M.LATENT.boil)} J/g; esse calor é liberado de novo quando o vapor se condensa nas nuvens, alimentando tempestades e levando calor dos trópicos para os polos.</p>
      <p><b>A água dissolve.</b> Suas extremidades carregadas puxam íons para fora dos minerais, e é por isso que os rios levam sais dissolvidos ao mar e que a água intemperiza tão bem a rocha (página 6.2).</p>
      <p><b>A água escoa e tem tensão superficial.</b> Ela penetra no solo e nas fendas por capilaridade, carrega sedimentos e, quando congelada em geleiras, esculpe vales em forma de U.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "A densidade da água e o gelo que flutua",
  },
  {
    kicker: '6.2', title: "A água quebra a rocha", sub: "intemperismo físico e químico",
    body: `      <p class="lede">O <b>intemperismo</b> quebra a rocha onde ela está. A água é responsável pela maior parte dele.</p>
      <p>O <b>intemperismo físico</b> quebra a rocha em pedaços menores sem mudar do que ela é feita. Na <b>gelifração</b> (a figura), a água congela numa fenda e se expande cerca de ${pc(M.EXPAND)}; o gelo empurra as paredes para os lados, e cada ciclo de congelamento e degelo abre a fenda um pouco mais. É mais rápida onde as temperaturas cruzam 0 °C com frequência, nas montanhas e em climas temperados frios. A água também desgasta a rocha carregando grãos que a raspam (abrasão), e as raízes das plantas também abrem as fendas.</p>
      <p>O <b>intemperismo químico</b> muda os próprios minerais. A água da chuva absorve dióxido de carbono e vira um ácido fraco, o ácido carbônico, que dissolve o calcário:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>Ao longo de milhares de anos, isso escava cavernas e dolinas. A água também transforma o feldspato, o mineral mais comum no granito, em argila, e o oxigênio dissolvido na água enferruja de vermelho os minerais com ferro (oxidação).</p>
      <p>Os dois trabalham juntos. O intemperismo físico quebra a rocha em pedaços menores, com mais área de superfície, onde a água pode atacá-la quimicamente. O intemperismo químico é mais rápido onde é quente e úmido, e é por isso que os solos tropicais são tão profundos.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "Gelifração",
  },
  {
    kicker: '6.3', title: "A água move e seleciona sedimentos", sub: "erosão, deposição e o ciclo das rochas",
    body: `      <p class="lede">A <b>erosão</b> leva embora o material intemperizado, pela água, vento, gelo e gravidade. A água corrente faz a maior parte, e o quanto ela consegue carregar depende da rapidez com que flui.</p>
      <table class="data">
        <tr><th>sedimento</th><th>tamanho do grão (mm)</th><th>ao tato</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>A figura.</b> Um riacho rápido e íngreme carrega grãos de todos os tamanhos. Onde entra num lago, ele desacelera e larga a carga em ordem: primeiro o cascalho, perto da foz; depois a areia; o silte mais longe; e a argila mais fina só onde a água está quase parada. Essa <b>seleção</b> constrói deltas e organiza os sedimentos em camadas por tamanho. Uma enchente, correndo mais depressa, pode mover blocos que ficam parados no resto do ano.</p>
      <p><b>O ciclo das rochas.</b> Soterrado sob mais camadas, o sedimento é comprimido e cimentado em <b>rocha sedimentar</b>: conglomerado a partir do cascalho, arenito a partir da areia, folhelho a partir da lama. O calor e a pressão no fundo da terra podem transformar qualquer rocha em <b>rocha metamórfica</b> (folhelho em ardósia, calcário em mármore), e a rocha que derrete e esfria de novo vira <b>rocha ígnea</b>, como o granito ou o basalto. O soerguimento traz tudo de volta à superfície para ser intemperizado outra vez. A tectônica de placas move a metade profunda desse ciclo e a água, a metade da superfície.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "Um riacho selecionando sua carga",
  },
  {
    kicker: '6.4', title: "O ciclo da água", sub: "onde está a água da Terra e como ela se move",
    body: `      <p class="lede">A Terra tem cerca de ${k(M.TOTAL / 1e6)} milhões de km³ de água. Quase toda ela está nos oceanos; só cerca de ${pc(M.FRESH, 1)} é doce, e a maior parte disso está congelada ou no subsolo.</p>
      <table class="data">
        <tr><th>reservatório</th><th>km³</th><th>parcela</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>A figura</b> desenha cada reservatório como um cubo cujo volume corresponde à sua água, então o oceano ofusca todo o resto. A luz solar evapora a água, principalmente do oceano; o vapor sobe, esfria e se condensa em nuvens, cai como chuva e neve e volta por rios e águas subterrâneas.</p>
      <p><b>Com que rapidez?</b> A cada ano, cerca de ${k(M.FLOWS.oceanEvap * 1000)} km³ evaporam do oceano e ${k(M.FLOWS.landEvap * 1000)} km³ da terra e das plantas, enquanto o ar guarda apenas ${k(S.air.km3)} km³ a cada instante. Então uma molécula de água permanece no ar por cerca de</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>O mesmo raciocínio dá a permanência média de uma molécula no oceano como cerca de ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} anos. Os rios levam cerca de ${k(M.FLOWS.runoff * 1000)} km³ por ano da terra de volta ao mar, equilibrando a chuva extra que cai sobre a terra.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "O ciclo da água, em escala de volume",
  },
  {
    kicker: '6.5', title: "Retroalimentações nos sistemas da Terra", sub: "mudanças que se amplificam ou se amortecem sozinhas",
    body: `      <p class="lede">Uma <b>retroalimentação</b> é um ciclo: uma mudança numa parte do sistema Terra causa mudanças em outras que voltam e afetam a primeira mudança. Uma <b>retroalimentação positiva</b> a amplifica; uma <b>retroalimentação negativa</b> a atenua.</p>
      <p><b>A retroalimentação gelo–albedo</b> (positiva), na figura. O <b>albedo</b> é a parcela da luz solar que uma superfície reflete: cerca de ${pc(M.ALBEDO.snow)} para a neve fresca, ${pc(M.ALBEDO.ice)} para o gelo marinho, apenas ${pc(M.ALBEDO.ocean)} para o oceano aberto. Sob ${M.SUN_EX} W/m² de luz solar (hipotético),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>então a água aberta absorve ${F(M.FEED_RATIO)} vezes mais. Se o Ártico esquenta e parte do gelo derrete, a água mais escura absorve mais luz solar, o que a esquenta mais e derrete mais gelo. O gelo marinho do Ártico em setembro encolheu cerca de ${M.SEAICE_TREND}% por década desde que os registros de satélite começaram, em 1979, e o Ártico está esquentando várias vezes mais depressa que a média global.</p>
      <p><b>Outras retroalimentações.</b> O ar mais quente retém mais vapor de água, que por sua vez é um gás do efeito estufa (positiva). O permafrost em degelo libera dióxido de carbono e metano (positiva). Ao longo de centenas de milhares de anos, o intemperismo químico age como um termostato (negativa): um clima mais quente e úmido intemperiza a rocha mais depressa, retirando dióxido de carbono do ar e esfriando o planeta.</p>
      <p><b>Sistemas em interação.</b> As retroalimentações cruzam os sistemas: a perda de plantas numa seca (biosfera) deixa o solo exposto à erosão (geosfera), o que reduz quanto da chuva se infiltra (hidrosfera). Construir represas, cortar florestas ou pavimentar a terra também desencadeia cadeias como essas.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "A retroalimentação gelo–albedo",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "A densidade da água líquida de 0 a 20 °C (CRC Handbook). Ela sobe até um pico a 4 °C e depois cai.", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "A água é mais densa a 4 °C. No inverno, a água a 4 °C afunda até o fundo dos lagos, enquanto a água mais fria e o gelo ficam por cima.", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "Água líquida perto de 0 °C.", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "O gelo flutua porque sua rede cristalina aberta o torna menos denso que a água líquida.", facts: () => [['density', `${M.ICE} g/cm³`], ["abaixo da superfície", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "Rocha partida ao longo de uma fenda: cada congelamento a abre mais.", facts: () => [] },
  wedge: { text: "Água líquida se infiltrando na fenda.", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "Gelo: a mesma água ocupa cerca de 9% mais espaço e empurra as paredes.", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "Um riacho íngreme. A água rápida pode levantar e rolar grãos maiores.", facts: () => [] },
  lake: { text: "Onde o riacho entra em água parada, ele desacelera e larga o que carrega.", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? "Os grãos mais pesados caem primeiro, perto da foz." : n === 'clay' ? "Os grãos mais finos se depositam por último, longe, na água parada." : "Deposita-se entre os grãos mais grossos e os mais finos."}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "A água evapora, se condensa, cai como chuva e neve e escorre de volta para o mar.", facts: () => [["evaporação do oceano", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["tempo no ar", `cerca de ${Math.round(M.AIR_DAYS)} dias`]] },
  // 6.5
  ocean5: { text: "O oceano aberto é escuro: absorve a maior parte da luz solar que o atinge.", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "O gelo marinho é claro: reflete grande parte da luz solar de volta ao espaço.", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "A luz solar que chega e a parcela que cada superfície reflete (as setas de volta).", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "A energia média absorvida. À medida que o gelo recua, ela aumenta, esquentando a água e derretendo mais gelo: uma retroalimentação positiva.", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};

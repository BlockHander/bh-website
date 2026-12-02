// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O interior da Terra e a tectônica de placas", sub: "um planeta quente e em camadas, cuja superfície está sempre em movimento",
    body: `      <p class="lede">Sob seus pés o chão parece parado, mas a Terra é uma máquina térmica. O calor do seu interior mantém o manto lentamente em agitação, e esse movimento carrega as placas de sua casca externa pela superfície, abrindo oceanos, erguendo montanhas e provocando terremotos e vulcões.</p>
      <p>A figura abre a Terra. Uma fina <b>crosta</b> rochosa repousa sobre um espesso <b>manto</b>; no centro há um <b>núcleo</b> de ferro e níquel, com a parte externa líquida (vermelha) e a interna sólida. Ninguém perfurou mais fundo que cerca de 12 km; quase tudo o que sabemos sobre o interior profundo vem das ondas de terremoto que o atravessam.</p>
      <p>Este capítulo vai dessa estrutura à convecção que move as placas, ao que acontece onde as placas se encontram e a como os processos dentro da Terra e na sua superfície, juntos, moldam o relevo em tempos e distâncias muito diferentes.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Dentro da Terra",
  },
  {
    kicker: '5.1', title: "Dentro da Terra", sub: "crosta, manto, núcleo externo e núcleo interno",
    body: `      <p class="lede">A Terra é organizada em camadas por densidade: o material mais pesado afundou para o centro enquanto o planeta era jovem e quente, e o mais leve subiu para o topo.</p>
      <table class="data">
        <tr><th>camada</th><th>profundidade (km)</th><th>estado</th><th>densidade (g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>A crosta é fina: cerca de ${L.crust.bot} km em média sob os continentes (até cerca de 70 km sob as montanhas altas) e cerca de ${M.OCEAN_CRUST} km sob os oceanos. Na figura, ela é desenhada quatro vezes mais espessa do que é, senão não apareceria. A crosta e o topo rígido do manto formam juntos a <b>litosfera</b>, com cerca de ${M.LITHO} km de espessura, que é fragmentada em placas.</p>
      <p><b>Um interior denso.</b> A massa da Terra, ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg, dividida pelo seu volume (raio <i>R</i> = ${k(M.R_E)} km), dá sua densidade média:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>Isso é cerca de o dobro da densidade da rocha da crosta (${M.RHO_CRUST} g/cm³), então o interior profundo deve ser muito mais denso: um núcleo de ferro, como os meteoritos de ferro que sobraram do nascimento do Sistema Solar.</p>
      <p><b>Calor.</b> A temperatura aumenta com a profundidade, até cerca de ${L.inner.T.replace('about ', '')} no centro, próximo da temperatura da superfície do Sol. O núcleo externo é líquido, e as correntes de seu ferro fundido geram o <b>campo magnético</b> da Terra (as partículas vermelhas em movimento), que protege a superfície do vento solar. O núcleo interno permanece sólido porque a pressão ali é altíssima.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "As camadas da Terra",
  },
  {
    kicker: '5.2', title: "As ondas sísmicas revelam o interior", sub: "como os terremotos nos deixam ver dentro do planeta",
    body: `      <p class="lede">Um terremoto envia ondas por toda a Terra. As <b>ondas P</b> (primárias) empurram e puxam a rocha na direção em que viajam, como o som; são as mais rápidas e passam por sólidos, líquidos e gases. As <b>ondas S</b> (secundárias) sacodem a rocha de um lado para o outro; são mais lentas e viajam apenas por sólidos.</p>
      <p><b>A figura.</b> As ondas saem do terremoto, no alto. Os sismômetros a até ${M.SHADOW.s}° em volta da Terra registram tanto ondas P quanto S. Além de ${M.SHADOW.s}°, nenhuma onda S chega: algo no caminho delas é líquido. Essa é a <b>zona de sombra das ondas S</b>, e seu tamanho dá o raio do núcleo externo líquido, cerca de ${k(M.CMB_R)} km. As ondas P atravessam o núcleo, mas desaceleram e se curvam ao entrar nele, deixando um anel de ${M.SHADOW.p0}° a ${M.SHADOW.p1}° onde quase nenhuma onda P direta chega: a <b>zona de sombra das ondas P</b>. Ondas P fracas nessa zona, refletidas em algo sólido, revelaram o núcleo interno em 1936 (Inge Lehmann).</p>
      <p>As ondas também aceleram e se curvam à medida que a rocha fica mais densa com a profundidade, e por isso seus caminhos são curvos. Cronometrar milhares de terremotos em milhares de estações permite aos sismólogos mapear o interior em 3D.</p>
      <p><b>Localizando um terremoto.</b> As ondas S chegam depois das ondas P, e a diferença cresce com a distância. Na crosta superior, com a P a cerca de ${M.WAVE.vp} km/s e a S a cerca de ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>Uma diferença S−P de ${M.EX_LAG} s coloca o terremoto a ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km de distância. As distâncias de três estações, desenhadas como círculos num mapa, se cruzam no epicentro.</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "Raios sísmicos e zonas de sombra",
  },
  {
    kicker: '5.3', title: "Convecção do manto", sub: "a máquina térmica sob as placas",
    body: `      <p class="lede">O calor flui para fora do interior da Terra a cerca de ${M.HEAT_TW} trilhões de watts (terawatts). Aproximadamente metade vem do decaimento de urânio, tório e potássio radioativos na rocha; o resto é calor que sobrou da formação da Terra e do núcleo.</p>
      <p>Esse calor atravessa o manto principalmente por <b>convecção</b>. O manto é rocha sólida, mas ao longo de milhões de anos ele flui como uma massa muito espessa. A rocha aquecida na base se expande, fica menos densa e sobe devagar; perto do topo, ela se espalha, esfria, fica mais densa e afunda de novo. <b>A figura</b> mostra dois desses rolos: rocha quente subindo sob uma dorsal (vermelha), rocha fria afundando nos lados (azul).</p>
      <p><b>O que move as placas.</b> As placas são o topo frio desse sistema. Onde uma placa é velha, fria e densa, ela afunda no manto numa zona de subducção e puxa o resto da placa atrás de si (<b>puxão da placa</b>, a maior força). Nas dorsais, a rocha quente que sobe levanta o fundo do mar, e as placas deslizam para longe ladeira abaixo (<b>empurrão da dorsal</b>). As placas se movem cerca de ${M.CONV_RATE[0]} a ${M.CONV_RATE[1]} cm por ano, mais ou menos tão depressa quanto crescem as unhas.</p>
      <p>A convecção também é como funciona o núcleo externo: seu ferro líquido se agita à medida que o calor escapa, o que mantém o campo magnético. Sem seu calor interno, a Terra estaria geologicamente morta, como a Lua.</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "Convecção no manto",
  },
  {
    kicker: '5.4', title: "Limites de placas", sub: "onde as placas se afastam, colidem e deslizam lado a lado",
    body: `      <p class="lede">A maioria dos terremotos, vulcões e cadeias de montanhas está ao longo das bordas das placas. O que se forma ali depende de como as duas placas se movem.</p>
      <table class="data">
        <tr><th>limite</th><th>movimento</th><th>o que se forma</th><th>exemplos</th></tr>
        <tr><td>divergente</td><td>se afastando</td><td>dorsais meso-oceânicas e novo fundo do mar; vales de rift em terra</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>convergente</td><td>se aproximando</td><td>fossas e vulcões onde uma placa é subductada; cadeias de montanhas onde continentes colidem</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>transformante</td><td>deslizando lado a lado</td><td>falhas e terremotos; crosta nem criada nem destruída</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>A figura.</b> À esquerda: duas placas se afastam e o magma preenche o espaço. No meio: uma placa oceânica densa mergulha sob um continente numa fossa; a água levada para baixo com ela derrete o manto acima, alimentando os vulcões. À direita: vistas de cima, duas placas se raspam ao longo de uma falha, e uma estrada construída atravessando-a é rasgada, como as estradas que cruzam a Falha de San Andreas.</p>
      <p>As placas não deslizam suavemente. O atrito as trava até que a tensão acumulada o vença, e a rocha se rompe: um <b>terremoto</b>. Os maiores terremotos ocorrem em zonas de subducção, como no Chile em 1960 e no Japão em 2011.</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "Três tipos de limite de placas",
  },
  {
    kicker: '5.5', title: "Construindo e desgastando o relevo", sub: "as forças internas o erguem, as forças da superfície o derrubam",
    body: `      <p class="lede">A forma do relevo é uma disputa. Os processos movidos pelo calor interno da Terra (vulcões, soerguimento, colisões de placas) o constroem; os processos movidos pelo Sol e pela gravidade (intemperismo, erosão pela água, gelo e vento, deslizamentos) o desgastam. Eles atuam em escalas muito diferentes, de um único deslizamento em segundos a uma cadeia de montanhas ao longo de dezenas de milhões de anos.</p>
      <p><b>A figura</b> é um <b>ponto quente</b>: uma pluma de manto quente que fica parada enquanto uma placa passa sobre ela. Cada vulcão cresce sobre a pluma, é levado embora, se extingue, é desgastado pela chuva e pelas ondas e afunda à medida que a placa sob ele esfria. O Havaí se formou assim; a curva na cadeia Havaí–Imperador registra uma mudança na direção da Placa do Pacífico há cerca de ${M.HAWAII_BEND} milhões de anos.</p>
      <p><b>Exemplo</b> (cadeia hipotética). A lava mais antiga de cada ilha:</p>
      <table class="data">
        <tr><th>distância ao ponto quente (km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>idade (milhões de anos)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>A placa se moveu ${M.CHAIN.at(-1)[0]} km em ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} milhões de anos: ${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> anos ≈ ${F(M.RATE)} cm por ano.</p>
      <p><b>As montanhas</b> funcionam do mesmo jeito. Uma cadeia que se eleva ${M.UPLIFT.up} mm por ano enquanto a erosão remove ${M.UPLIFT.down} mm por ano (taxas hipotéticas) ganha ${M.UPLIFT.up - M.UPLIFT.down} mm por ano, ${M.NET_KM_PER_MYR} km em um milhão de anos. Quando o soerguimento para, a erosão vence: os Apalaches, que talvez já tenham sido tão altos quanto o Himalaia, são hoje restos desgastados.</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "Um ponto quente sob uma placa em movimento",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "Ferro líquido no núcleo externo, mantido em movimento pelo calor que escapa e pela rotação da Terra. O metal em movimento age como um dínamo, criando o campo magnético da Terra.", facts: () => [] },
  // 5.2
  globe: { text: "A Terra em corte: manto e crosta rochosos em torno do núcleo externo líquido.", facts: () => [["raio do núcleo", `${k(M.CMB_R)} km`]] },
  quake: { text: "O foco do terremoto, onde a rocha se rompeu primeiro. O ponto da superfície acima dele é o epicentro.", facts: () => [] },
  swave: { text: "Ondas S: tremor de um lado para o outro que só os sólidos conseguem transmitir. Elas param no núcleo externo.", facts: () => [["velocidade (crosta superior)", `cerca de ${M.WAVE.vs} km/s`]] },
  pwave: { text: "Ondas P: ondas de empurra e puxa, as primeiras a chegar. Elas atravessam o núcleo, mas se curvam ao entrar e sair dele.", facts: () => [["velocidade (crosta superior)", `cerca de ${M.WAVE.vp} km/s`]] },
  shadow: { text: "Onde as ondas não chegam. Nenhuma onda S além de 104° (o núcleo é líquido); nenhuma onda P direta de 104° a 140° (o núcleo as curva).", facts: () => [["sombra S", `além de ${M.SHADOW.s}°`], ["sombra P", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "Uma fatia do manto, com quase 2,900 km de profundidade, desenhada muito mais achatada do que é.", facts: () => [] },
  cells: { text: "Rolos de convecção: a mesma rocha dá voltas, subindo quando quente e afundando quando fria, ao longo de dezenas de milhões de anos.", facts: () => [["fluxo de calor para fora da Terra", `cerca de ${M.HEAT_TW} TW`]] },
  flow: { text: "A rocha quente é menos densa, então sobe; a rocha fria é mais densa, então afunda.", facts: () => [] },
  plates2: { text: "As placas: afastadas onde a rocha sobe e puxadas para baixo onde a placa fria afunda.", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/ano`]] },
  // 5.4
  divergent: { text: "Um limite divergente: as placas se afastam e o magma que sobe forma crosta nova.", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "Um limite convergente: aqui uma placa oceânica é subductada sob um continente, formando uma fossa e uma linha de vulcões.", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "Um limite transformante, visto de cima: as placas deslizam lado a lado, e tudo o que foi construído sobre a falha é deslocado.", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "Uma placa oceânica se movendo sobre um ponto quente fixo.", facts: () => [['speed', `cerca de ${F(M.RATE)} cm/ano`]] },
  sea5: { text: "O nível do mar. As ilhas antigas são erodidas e afundam abaixo dele, tornando-se montes submarinos.", facts: () => [] },
  plume: { text: "Uma pluma do manto: rocha quente subindo do fundo do manto e derretendo ao se aproximar da superfície.", facts: () => [] },
  islands: { text: "Cada ilha é construída sobre a pluma, depois levada embora, desgastada pela erosão e afundada à medida que a placa esfria.", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} milhões de anos`]) },
  motion5: { text: "O movimento da placa: as ilhas ficam mais velhas na direção em que ela se move.", facts: () => [] },
};

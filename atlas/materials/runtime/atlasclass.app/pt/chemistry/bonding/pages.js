// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Estrutura e propriedades dos compostos", sub: "as ligações e as geometrias que formam",
    body: `
      <p class="lede">Os átomos se ligam porque elétrons atraídos por dois núcleos ao mesmo tempo têm menos energia do que elétrons presos a um só. A forma como os elétrons se distribuem decide o resto: o tipo de ligação, a geometria da molécula e o comportamento da substância.</p>
      <p>Os elétrons podem ser compartilhados igualmente, compartilhados desigualmente, transferidos de um átomo para outro ou reunidos em todo um pedaço de metal. São as ligações covalente, covalente polar, iônica e metálica.</p>
      <p>Em uma molécula, os pares de elétrons ao redor de cada átomo se afastam o máximo possível. Isso define a geometria. A figura percorre ${M.SHAPES.length} moléculas com um átomo central: conforme ligações e pares isolados (vermelho) são adicionados ou trocados, a geometria muda.</p>
      <p>Este capítulo trata dos tipos de ligação, da curva de energia que dá comprimento a uma ligação, dos sólidos iônicos e metálicos, dos diagramas de Lewis, da ressonância e da carga formal, e das geometrias, da polaridade e da hibridização que decorrem deles.</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "Domínios eletrônicos e geometria molecular",
  },
  {
    kicker: '2.1', title: "Tipos de ligações químicas", sub: "compartilhado, deslocado, transferido",
    body: `
      <p class="lede">Uma ligação é a atração de dois núcleos pelos mesmos elétrons. O tipo de ligação que se forma depende da força com que cada átomo os atrai.</p>
      <p><b>Eletronegatividade</b> é a atração de um átomo pelos elétrons de uma ligação. Ela aumenta ao longo de um período e diminui ao descer em um grupo; o flúor tem a maior. Valores na escala de Pauling:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>Dois átomos idênticos compartilham o par igualmente: uma ligação <b>covalente apolar</b>. Entre dois ametais diferentes, o par fica mais perto do átomo mais eletronegativo, que tem carga parcial negativa, δ−; o outro fica δ+. Essa é uma ligação <b>covalente polar</b>. Entre um metal e um ametal, o elétron é, na prática, transferido, deixando um cátion e um ânion unidos por sua atração: uma ligação <b>iônica</b>.</p>
      <table class="data">
        <tr><th>ligação</th><th>ΔEN</th><th>tipo</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>Quanto maior a diferença, mais polar a ligação; não há uma linha nítida entre covalente polar e iônica. Como regra prática, metal com ametal é iônica e ametal com ametal é covalente, mas a melhor evidência são as propriedades da substância. Átomos de metal ligados entre si compartilham seus elétrons de valência por todo o pedaço: ligação <b>metálica</b> (2.4).</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "Onde fica o par ligante",
  },
  {
    kicker: '2.2', title: "Força intramolecular e energia potencial", sub: "por que uma ligação tem um comprimento",
    body: `
      <p class="lede">Quando dois átomos de hidrogênio se aproximam, cada elétron é atraído pelos dois núcleos e a energia diminui. Se forem empurrados ainda mais, os dois núcleos se repelem e a energia sobe bruscamente.</p>
      <p>O gráfico mostra a energia potencial em função da distância <i>r</i> entre os núcleos; zero corresponde aos dois átomos bem afastados. O fundo do poço é onde atração e repulsão se equilibram:</p>
      <ul>
        <li>sua distância é o <b>comprimento de ligação</b>, ${M.H2.re} pm para o H<sub>2</sub>;</li>
        <li>sua profundidade é a <b>energia de ligação</b>, ${M.H2.De} kJ/mol: a energia necessária para separar os átomos.</li>
      </ul>
      <p>As setas vermelhas nos átomos mostram a força resultante: para dentro além de ${M.H2.re} pm e para fora aquém dela.</p>
      <p><b>Por ligação.</b> ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)} para uma ligação H–H.</p>
      <p>O Cl<sub>2</sub> (azul) tem átomos maiores: seu poço fica mais afastado, em ${M.CL2.re} pm, e é mais raso, ${M.CL2.De} kJ/mol. Mais pares compartilhados entre os mesmos dois átomos formam uma ligação mais curta e mais forte:</p>
      <table class="data">
        <tr><th>ligação</th><th>ordem</th><th>comprimento (pm)</th><th>energia (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>Entre íons, a atração segue a lei de Coulomb, ${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}: cargas maiores e íons menores se atraem mais fortemente.</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "Energia de dois átomos de H em função da distância",
  },
  {
    kicker: '2.3', title: "Estrutura dos sólidos iônicos", sub: "uma rede de cargas alternadas",
    body: `
      <p class="lede">Um sólido iônico não tem moléculas. Cátions e ânions se empilham em uma <b>rede</b> tridimensional repetitiva, arranjados de modo que cada íon seja cercado por íons de carga oposta.</p>
      <p>No cloreto de sódio, cada Na<sup>+</sup> tem seis vizinhos Cl<sup>−</sup> e cada Cl<sup>−</sup> tem seis Na<sup>+</sup>, a ${M.NACL_D} pm de distância. O arranjo mantém a atração a mais alta e a repulsão a mais baixa possível. O Cl<sup>−</sup> (${M.ION['Cl−']} pm) é muito maior que o Na<sup>+</sup> (${M.ION['Na+']} pm): adicionar um elétron torna o ânion maior que seu átomo, e remover um torna o cátion menor.</p>
      <p>A força da rede segue a lei de Coulomb nas cargas dos íons e na distância entre os centros dos íons:</p>
      <table class="data">
        <tr><th>sólido</th><th>cargas</th><th><i>d</i> (pm)</th><th>energia de rede (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>Exemplo.</b> MgO e NaF: as distâncias são próximas (${M.dIon(MgO)} e ${M.dIon(NaF)} pm), mas as cargas são o dobro:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>Por isso o MgO funde a uma temperatura muito mais alta (${MgO.mp} °C contra ${NaF.mp} °C do NaF). A carga importa mais que o tamanho.</p>
      <p>A mesma imagem explica as propriedades. Sólidos iônicos são duros, com altos pontos de fusão. São <b>quebradiços</b>: ao deslocar uma camada em um íon, cargas iguais ficam frente a frente, se repelem e o cristal se parte. Não conduzem eletricidade no estado sólido, pois os íons estão fixos; fundidos ou dissolvidos, os íons se movem e transportam corrente.</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "Cloreto de sódio, cisalhado",
  },
  {
    kicker: '2.4', title: "Estrutura dos metais e das ligas metálicas", sub: "cátions em um mar de elétrons",
    body: `      <p class="lede">Em um metal, os elétrons de valência deixam seus átomos e se movem por todo o sólido. O metal é uma rede de cátions mantida unida por esse <b>mar de elétrons deslocalizados</b>.</p>
      <p>Isso explica as propriedades dos metais. Eles <b>conduzem</b> eletricidade e calor, porque os elétrons estão livres para se mover. São <b>maleáveis</b> e <b>dúcteis</b>: uma camada de cátions pode deslizar sobre a seguinte sem quebrar nada, pois os elétrons acompanham o movimento e nunca se colocam cargas iguais frente a frente. Compare com o cristal iônico em 2.3.</p>
      <p>Uma <b>liga metálica</b> é uma mistura de um metal com outros elementos e mantém as propriedades metálicas.</p>
      <ul>
        <li>Em uma <b>liga substitucional</b>, os átomos têm tamanho semelhante e um substitui o outro nas posições da rede. Latão: zinco (${M.RAD.Zn} pm) no cobre (${M.RAD.Cu} pm), raios com ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}% de diferença. Sua densidade fica entre as dos dois metais.</li>
        <li>Em uma <b>liga intersticial</b>, átomos bem menores preenchem os vazios entre os maiores. Aço: carbono (${M.RAD.C} pm) no ferro (${M.RAD.Fe} pm). Os átomos pequenos se ligam à rede e travam as camadas, por isso o aço é mais rígido, e menos maleável e dúctil, que o ferro.</li>
      </ul>
      <p>Na figura, as fileiras de cima são empurradas um átomo para o lado: o cobre e o latão deslizam; o aço emperra.</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "Cobre, latão e aço",
  },
  {
    kicker: '2.5', title: "Diagramas de Lewis", sub: "posicionando os elétrons de valência",
    body: `      <p class="lede">Uma <b>estrutura de Lewis</b> mostra todos os elétrons de valência de uma molécula ou íon, como pares ligantes (traços) entre átomos e pares isolados (pontos) em um átomo.</p>
      <p>Desenhando o CO<sub>2</sub>, passo a passo:</p>
      <ol>
        <li><b>Conte</b> os elétrons de valência: ${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}. Some um para cada carga negativa de um íon; subtraia um para cada carga positiva.</li>
        <li><b>Conecte</b> os átomos com ligações simples. O átomo menos eletronegativo vai no centro; o H nunca é central. ${4} elétrons usados.</li>
        <li><b>Complete</b> os átomos externos até oito com pares isolados. Todos os ${M.CO2_E} são usados, mas o carbono tem apenas quatro.</li>
        <li>Se o átomo central estiver incompleto, <b>mova</b> pares isolados dos átomos externos para formar ligações. Dois movimentos dão O=C=O, e todos os átomos ficam com octeto.</li>
      </ol>
      <p>No octeto, os pares ligantes contam para os dois átomos. O hidrogênio comporta dois elétrons, não oito.</p>
      <p><b>Exemplo.</b> O NH<sub>3</sub> tem ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} elétrons de valência: três ligações N–H usam seis, e os dois últimos formam um par isolado no N.</p>
      <p>Nem toda molécula obedece à regra do octeto. O boro no BF<sub>3</sub> tem seis elétrons. O NO tem um número ímpar, 11, então um átomo fica incompleto. Átomos do período 3 em diante podem ter mais de oito, como o S no SF<sub>6</sub> (doze) e o P no PCl<sub>5</sub> (dez).</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "Desenhando o CO₂",
  },
  {
    kicker: '2.6', title: "Ressonância e carga formal", sub: "escolhendo e combinando diagramas de Lewis",
    body: `      <p class="lede">Algumas moléculas e íons têm mais de uma estrutura de Lewis válida. A carga formal indica a melhor; a ressonância combina as equivalentes.</p>
      <p>A <b>carga formal</b> é a carga que um átomo teria se cada par ligante fosse compartilhado exatamente por igual:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>sendo <i>V</i> os elétrons de valência do átomo, <i>L</i> os elétrons de seus pares isolados e <i>B</i> seus elétrons ligantes. As cargas formais somam a carga da espécie. A melhor estrutura tem cargas formais o mais próximas possível de zero e coloca qualquer carga formal negativa no átomo mais eletronegativo.</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O vence: todos zeros.</p>
      <p><b>Ressonância.</b> O nitrato, NO<sub>3</sub><sup>−</sup>, tem ${M.NO3_E} elétrons de valência. Três estruturas servem, iguais exceto pelo O que tem a ligação dupla. Em cada uma, o N tem carga formal ${sgn(M.FC_NO3.N)}, o O de ligação dupla ${sgn(M.FC_NO3.Od)}, os O de ligação simples ${sgn(M.FC_NO3.Os)}: total −1.</p>
      <p>O íon não é nenhuma delas. Ele é o <b>híbrido de ressonância</b>, a média: o par π está <b>deslocalizado</b> pelas três ligações. Cada ligação N–O tem ordem (2 + 1 + 1)/3 = 4/3, as três têm o mesmo comprimento, entre o de uma ligação simples e o de uma dupla, e cada O carrega −⅔. O íon não fica alternando entre as estruturas.</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "Nitrato: três estruturas, um híbrido",
  },
  {
    kicker: '2.7', title: "VSEPR e geometria molecular", sub: "os domínios eletrônicos se afastam",
    body: `      <p class="lede">Os pares de elétrons ao redor de um átomo central se repelem e se afastam o máximo possível. Essa é a <b>repulsão dos pares de elétrons da camada de valência</b>, VSEPR.</p>
      <p>Conte os <b>domínios de elétrons</b> no átomo central: cada par isolado é um, e cada ligação é um, seja simples, dupla ou tripla. O número de domínios fixa seu arranjo; a <b>geometria molecular</b> é nomeada apenas pelos átomos.</p>
      <table class="data">
        <tr><th></th><th>domínios</th><th>pares isolados</th><th>geometria</th><th>ângulo</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>Um par isolado é atraído por um só núcleo e se espalha mais que um par ligante, então comprime as ligações: CH<sub>4</sub>, NH<sub>3</sub> e H<sub>2</sub>O têm quatro domínios, mas seus ângulos caem de 109.5° para 107° e 104.5°.</p>
      <p>Com cinco domínios, os pares isolados ocupam as posições equatoriais, onde têm mais espaço. Com seis, dois pares isolados ficam opostos um ao outro.</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "As geometrias do VSEPR",
  },
  {
    kicker: '2.7', title: "Polaridade molecular", sub: "os dipolos de ligação se somam ou se anulam",
    body: `      <p class="lede">Uma molécula é <b>polar</b> se sua carga é desigual: uma extremidade δ+, a outra δ−. Isso exige ligações polares e uma geometria em que elas não se anulem.</p>
      <p>Cada ligação polar tem um <b>dipolo de ligação</b>, desenhado como uma seta em direção ao átomo mais eletronegativo. O <b>dipolo resultante</b> da molécula é a soma vetorial deles.</p>
      <ul>
        <li>O CO<sub>2</sub> é linear. Seus dois dipolos C=O são iguais e opostos, então ele é <b>apolar</b>, embora as duas ligações sejam polares. O BF<sub>3</sub> (trigonal plana) e o CH<sub>4</sub> e o CCl<sub>4</sub> (tetraédricos) se anulam do mesmo modo.</li>
        <li>A H<sub>2</sub>O é angular. Seus dois dipolos O–H apontam em parte para o mesmo lado e somam um dipolo resultante em direção ao O: ela é <b>polar</b>. O NH<sub>3</sub> também, uma pirâmide com o par isolado no topo.</li>
        <li>Qualquer átomo trocado em uma geometria simétrica desfaz o equilíbrio: o CH<sub>2</sub>Cl<sub>2</sub> é polar.</li>
      </ul>
      <p>Entre placas carregadas, uma molécula polar sente uma força de giro. A água gira para apontar a extremidade do O para a placa positiva e a do H para a negativa. O CO<sub>2</sub> não sente força de giro resultante e continua girando livremente.</p>
      <p>Um par isolado no átomo central normalmente indica uma molécula polar, a menos que a geometria continue simétrica, como no XeF<sub>2</sub> (linear) e no XeF<sub>4</sub> (quadrada plana).</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "Polar e apolar em um campo",
  },
  {
    kicker: '2.7', title: "Hibridização, ligações σ e π", sub: "de que é feita uma ligação dupla",
    body: `      <p class="lede">A primeira ligação entre dois átomos é uma <b>ligação σ (sigma)</b>: os orbitais se sobrepõem de frente, na linha entre os núcleos. Uma segunda ou terceira ligação é uma <b>ligação π (pi)</b>: os orbitais p se sobrepõem lado a lado, acima e abaixo dessa linha.</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>cada C</th><th>ângulo</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>Uma ligação simples é uma σ; uma dupla é uma σ e uma π; uma tripla é uma σ e duas π. Toda ligação C–H é σ.</p>
      <p>Uma ligação σ é simétrica em torno do seu eixo, então as duas pontas do etano giram livremente. Uma ligação π precisa que seus dois orbitais p fiquem paralelos: girar uma ponta a romperia, então o eteno é mantido plano, e por isso uma ligação C=C não gira.</p>
      <p>A <b>hibridização</b> classifica o átomo central pelo número de domínios de elétrons: dois domínios <b>sp</b> (linear, 180°), três <b>sp²</b> (trigonal plana, 120°), quatro <b>sp³</b> (tetraédrica, 109.5°). No nitrato (2.6), o N tem três domínios: sp². O exame AP pede apenas sp, sp² e sp³, não como os orbitais híbridos são obtidos.</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "ligações σ giram; ligações π travam",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "Dois átomos unidos por um par ligante. O da esquerda tem a menor eletronegatividade; o par é desenhado deslocado para o da direita.", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`EN de ${B.a}`, M.EN[B.a].toFixed(2)], [`EN de ${B.b}`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "Os dois elétrons da ligação e a região onde é provável encontrá-los. Atração igual o mantém centralizado; atração desigual o desloca, gerando cargas parciais; com uma grande diferença entre um metal e um ametal, ele passa para um átomo: íons.", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "Diferença de eletronegatividade, de 0 (átomos idênticos) em diante. É um contínuo: o covalente polar passa gradualmente para o iônico, sem uma linha nítida.", facts: s => [["esta ligação", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "Energia potencial de dois átomos de hidrogênio em função da distância entre seus núcleos. Longe, zero; mais perto, menor, pois ambos os núcleos atraem ambos os elétrons; perto demais, bem maior, pois os núcleos se repelem.", facts: () => [["comprimento de ligação", `${M.H2.re} pm`], ["energia de ligação", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "A mesma curva para o Cl₂. Átomos maiores: uma ligação mais longa e um poço mais raso.", facts: () => [["comprimento de ligação", `${M.CL2.re} pm`], ["energia de ligação", `${M.CL2.De} kJ/mol`]] },
  well: { text: "O mínimo: sua distância é o comprimento de ligação, e sua profundidade abaixo de zero é a energia de ligação, a energia necessária para separar os átomos.", facts: () => [["r no mínimo", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["por ligação", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "A energia do par na distância atual.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "Dois átomos de H, cada um com um núcleo (um próton) e um elétron. As setas vermelhas mostram a força resultante em cada núcleo: aproximam-nos além do comprimento de ligação e afastam-nos dentro dele.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["força resultante", Math.abs(r - M.H2.re) < 3 ? "nenhuma: equilibrado" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "Íons cloreto, Cl⁻. Cada um é cercado por seis Na⁺.", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["vizinhos mais próximos", "6 Na⁺"], ["distância Na–Cl", `${M.NACL_D} pm`]] },
  cations: { text: "Íons sódio, Na⁺. Menores que o átomo de Na (perdeu a camada externa), cada um cercado por seis Cl⁻.", facts: () => [['radius', `${M.ION['Na+']} pm`], ["vizinhos mais próximos", "6 Cl⁻"]] },
  slip: { text: "Deslize as camadas de cima um íon para o lado e cada íon fica sobre outro de mesma carga. A repulsão racha o cristal: por isso os sólidos iônicos são quebradiços.", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["cargas iguais frente a frente", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "Elétrons de valência que pertencem ao metal inteiro, movendo-se entre os cátions. Eles conduzem corrente e calor e mantêm os cátions unidos, qualquer que seja o arranjo deles.", facts: () => [['in', "cobre, latão e aço igualmente"]] },
  cu: { text: "Cobre puro: um só tamanho de cátion. Uma fileira deslocada de um átomo cai num arranjo idêntico, então o metal se dobra em vez de quebrar.", facts: () => [["raio do Cu", `${M.RAD.Cu} pm`]] },
  brass: { text: "Latão: átomos de zinco substituem átomos de cobre nos sítios da rede. Os tamanhos são próximos, então a rede quase não muda.", facts: () => [["raio do Zn", `${M.RAD.Zn} pm`], ["diferença em relação ao Cu", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "Aço: átomos de carbono nos buracos entre os átomos de ferro. Eles travam as camadas, então a fileira não consegue deslizar: o aço é mais resistente e mais duro que o ferro, e menos maleável.", facts: () => [["raio do C", `${M.RAD.C} pm`], ["raio do Fe", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O, C, O. O carbono é o menos eletronegativo, por isso fica no meio.", facts: () => [["elétrons de valência", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "Pares ligantes: cada um conta para o octeto dos dois átomos que une. Um traço no diagrama de Lewis.", facts: () => [["no CO₂", "4 pares: duas ligações duplas"]] },
  lonepairs: { text: "Pares isolados: elétrons de um único átomo.", facts: () => [["em cada O, por fim", "2 pares"]] },
  moved: { text: "Depois de colocados os pares isolados, o carbono tem só quatro elétrons. Um par isolado de cada oxigênio vira uma segunda ligação, e todos os átomos ficam com oito.", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "O nitrogênio: uma ligação dupla e duas simples em todas as estruturas, oito elétrons ligantes e nenhum par isolado.", facts: () => [["carga formal", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "Os três oxigênios. Carga formal 0 quando há ligação dupla, −1 quando é simples; no híbrido, −⅔ cada.", facts: () => [["ligado por ligação dupla", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["ligado por ligação simples", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "As três ligações σ N–O, presentes em todas as estruturas de ressonância.", facts: () => [["ligações σ", '3']] },
  pis: { text: "Um par π. Em cada estrutura ele fica em uma ligação N–O; no íon real, está distribuído pelas três, um terço em cada.", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`ordem de ligação ${k + 1}`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "O átomo central. Seus domínios eletrônicos, ligações e pares isolados, se afastam o máximo possível.", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "além do sp³: não cai na prova"]]; } },
  bonded: { text: "Os átomos ligados ao centro. O nome da forma vem de onde eles estão; os pares isolados não aparecem no nome.", facts: s => { const S = nowS(s); return [["átomos ligados", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "Pares isolados no átomo central. Cada um ocupa um domínio e mais espaço que um par ligante, aproximando as ligações.", facts: s => { const S = nowS(s); return [["pares isolados", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "Duas placas com cargas opostas: um campo elétrico entre elas, de + para −.", facts: () => [] },
  water: { text: "Água: angular, 104.5°. Os dipolos das ligações O–H se somam num dipolo resultante, então o campo a gira até o O ficar voltado para a placa positiva.", facts: s => [["inclinação em relação ao campo", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "O dipolo resultante da água, voltado para o oxigênio δ−. Uma molécula polar se alinha assim contra o sentido do campo.", facts: () => [['polar', 'yes']] },
  co2: { text: "Dióxido de carbono: linear. Suas duas ligações polares se anulam; sem dipolo resultante, o campo não consegue girá-la.", facts: () => [['polar', 'no']] },
  bonddip: { text: "Os dois dipolos de ligação do CO₂, cada um voltado para o O. Iguais e opostos: somam zero, qualquer que seja a orientação da molécula.", facts: () => [["dipolo resultante", '0']] },
  pi: { text: "Ligações π: dois orbitais p se sobrepondo lado a lado, um lóbulo acima e outro abaixo da ligação σ. Só se sobrepõem enquanto os orbitais permanecem paralelos.", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["torção do eteno", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["sobreposição π, cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "Etano: todas as ligações são σ. As duas extremidades CH₃ giram livremente em torno da ligação C–C.", facts: () => [['σ', '7'], ['π', '0'], ["cada C", 'sp³']] },
  ethene: { text: "Eteno: C=C, uma σ e uma π. Plano, 120° em cada C; a ligação π resiste à torção.", facts: () => [['σ', '5'], ['π', '1'], ["cada C", 'sp²']] },
  ethyne: { text: "Etino: C≡C, uma σ e duas π em ângulo reto. Linear.", facts: () => [['σ', '3'], ['π', '2'], ["cada C", 'sp']] },
};

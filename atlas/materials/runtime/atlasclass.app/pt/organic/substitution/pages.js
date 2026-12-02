// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Substituição e eliminação", sub: "o que acontece em um carbono que tem um grupo de saída",
    body: `
      <p class="lede">Um carbono ligado a um halogênio é ligeiramente positivo, e o haleto pode sair levando os elétrons da ligação. Duas coisas podem acontecer em seguida: um <b>nucleófilo</b> toma o lugar do haleto (substituição) ou uma <b>base</b> arranca um H vizinho e se forma uma ligação dupla (eliminação).</p>
      <p>A figura mostra o caso mais simples: o hidróxido substituindo o brometo no bromometano, em uma etapa só e suave.</p>
      <p>Cada tipo vem em dois mecanismos, nomeados pelo que a etapa lenta envolve: <b>SN2</b> e <b>E2</b> (duas espécies, uma etapa), <b>SN1</b> e <b>E1</b> (uma espécie, passando por um carbocátion). Este capítulo trata de cada um, do que define sua velocidade e de como saber qual deles um dado substrato e reagente seguirão.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "Uma reação SN2",
  },
  {
    kicker: '5.1', title: "A reação SN2", sub: "uma etapa, por trás",
    body: `
      <p class="lede"><b>SN2</b> significa substituição nucleofílica bimolecular. O par isolado do nucleófilo ataca o carbono enquanto o grupo de saída se vai, tudo em uma só etapa.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>Ataque pela retaguarda.</b> O nucleófilo chega pelo lado oposto ao do grupo de saída, em direção ao orbital antiligante C–Br. No <b>estado de transição</b>, o carbono está parcialmente ligado a ambos, com seus outros três grupos no plano entre eles.</p>
      <p><b>Inversão.</b> Os três grupos viram como um guarda-chuva no vento. Em um estereocentro, a configuração se inverte (a <b>inversão de Walden</b>): o (R)-2-bromobutano e o hidróxido dão (S)-butan-2-ol.</p>
      <p><b>Cinética.</b> As duas espécies estão no mesmo estado de transição, então a velocidade depende de ambas:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>Dobre qualquer das concentrações e a velocidade dobra. O perfil de energia tem uma colina e nenhum intermediário.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2: ataque pela retaguarda e inversão",
  },
  {
    kicker: '5.2', title: "O que torna a SN2 rápida", sub: "substrato, nucleófilo, grupo de saída, solvente",
    body: `
      <p class="lede">Quatro coisas definem a velocidade de uma SN2.</p>
      <p><b>O substrato.</b> O nucleófilo precisa alcançar a parte de trás do carbono. Cada grupo alquila ali atrapalha: metila &gt; primário &gt; secundário, e haletos terciários não reagem por SN2 de jeito nenhum. Haletos vinílicos e arílicos também não.</p>
      <p><b>O nucleófilo.</b> Com CH<sub>3</sub>Br, em relação à água (barras, escala logarítmica): hidróxido ${n(ho)}, cloreto ${n(cl)}, iodeto ${n(iod)}. Um ânion vence seu ácido conjugado neutro (HO<sup>−</sup> acima de H<sub>2</sub>O) e, em água ou álcool, os átomos maiores e mais polarizáveis levam vantagem (I<sup>−</sup> acima de Cl<sup>−</sup>).</p>
      <p><b>O grupo de saída.</b> Bons grupos de saída são bases fracas, estáveis por si sós: TsO<sup>−</sup> (tosilato) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup> e NH<sub>2</sub><sup>−</sup> são básicos demais para sair; um álcool só reage depois que seu OH é protonado ou transformado em tosilato.</p>
      <p><b>O solvente.</b> A água e os álcoois fazem ligação de hidrogênio com um nucleófilo aniônico e o retardam. Os solventes apróticos polares (DMSO, DMF, acetonitrila) dissolvem o sal sem aprisionar o ânion: a azida com 1-bromobutano reage ${n(M.SOLVENT.aprotic)} vezes mais rápido em HMPA que em metanol.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "Congestionamento e o nucleófilo",
  },
  {
    kicker: '5.3', title: "A reação SN1", sub: "duas etapas, passando por um carbocátion",
    body: `
      <p class="lede"><b>SN1</b>: substituição nucleofílica unimolecular. O grupo de saída sai primeiro, por conta própria; o nucleófilo se adiciona ao carbocátion depois.</p>
      <ol>
        <li><b>Ionização</b> (lenta): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>Captura</b> (rápida): a água se adiciona ao carbocátion e depois perde um próton, dando o álcool.</li>
      </ol>
      <p>Só o substrato participa da etapa lenta, então</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>e a concentração do nucleófilo não importa. O perfil tem duas colinas, com o carbocátion no vale entre elas.</p>
      <p><b>Estereoquímica.</b> O carbocátion é plano, então o nucleófilo pode se adicionar a qualquer face: um estereocentro dá uma mistura das duas configurações, perto da racêmica, muitas vezes com um pequeno excesso de inversão, porque o haleto que está saindo ainda protege a face da frente.</p>
      <p><b>O que favorece a SN1</b> é o oposto do que favorece a SN2: substratos terciários (com água, o brometo de terc-butila reage mais de ${n(M.SN1_FACTOR.vsMethyl)} vezes mais rápido que o CH<sub>3</sub>Br), nucleófilos fracos como água e álcoois e solventes polares próticos que estabilizam os íons: o cloreto de terc-butila se ioniza ${n(M.SN1_FACTOR.solvent)} vezes mais rápido em água que em etanol.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1: ionização, depois captura",
  },
  {
    kicker: '5.4', title: "Carbocátions", sub: "estabilidade e rearranjo",
    body: `
      <p class="lede">O carbono de um carbocátion é sp², plano, com um <b>orbital p vazio</b>. Tudo o que lhe fornece densidade eletrônica estabiliza o cátion:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>Hiperconjugação.</b> Uma ligação C–H em um carbono vizinho, alinhada com o orbital vazio, compartilha um pouco de seu par com ele. Cada metila oferece três ligações assim: o cátion terciário tem ${M.neighborCH(3)}, o cátion metila nenhuma (barras). Os grupos alquila também empurram densidade pelas ligações σ (indução).</p>
      <p>A <b>ressonância</b> ajuda mais que tudo. Um cátion alílico ou benzílico espalha sua carga por vários carbonos: um cátion alílico primário é quase tão estável quanto um alquílico secundário.</p>
      <p><b>O postulado de Hammond.</b> O estado de transição de uma etapa endergônica se parece com o produto de alta energia. Assim, o que estabiliza o carbocátion também diminui a barreira para formá-lo: quanto mais estável o cátion, mais rápidas a SN1 e a E1.</p>
      <p><b>Rearranjos.</b> Um carbocátion ao lado de um carbono que poderia sustentar melhor a carga pode deslocar um hidrogênio (com seu par, um <b>deslocamento de hidreto</b>) ou uma metila para o outro lado: um cátion secundário ao lado de uma C–H terciária vira o cátion terciário. Os produtos de SN1 e E1 muitas vezes vêm do cátion rearranjado.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "Carbocátions, de metílico a terciário",
  },
  {
    kicker: '5.5', title: "A reação E2", sub: "uma etapa, e a regra de Zaitsev",
    body: `
      <p class="lede">Na <b>E2</b> (eliminação bimolecular), uma base retira um próton do carbono vizinho ao grupo de saída enquanto a C=C se forma e o grupo de saída se vai, tudo ao mesmo tempo.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Anti-periplanar.</b> O H e o grupo de saída ficam em um plano, em lados opostos da ligação C–C. Assim, o orbital C–H fica alinhado para fluir para o orbital antiligante C–Br, e os dois orbitais que restam se tornam a ligação π. Nos ciclo-hexanos, ambos precisam estar na posição axial.</p>
      <p><b>A ligação C–H se rompe na etapa lenta.</b> Trocar esse H por deutério deixa a reação ${M.E2.kie} vezes mais lenta (o efeito isotópico do deutério).</p>
      <p><b>A regra de Zaitsev.</b> Quando a base pode retirar um H de mais de um carbono, o alceno mais substituído (mais estável) geralmente vence. O 2-bromo-2-metilbutano com etóxido de sódio dá ${M.ZAITSEV.ethoxide.more}% de 2-metilbut-2-eno e ${M.ZAITSEV.ethoxide.less}% de 2-metilbut-1-eno.</p>
      <p>Uma base volumosa, o terc-butóxido de potássio, alcança com mais facilidade o CH<sub>3</sub> mais exposto e inverte o resultado: ${M.ZAITSEV.tbutoxide.less}% do alceno menos substituído (o produto de Hofmann).</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2: eliminação anti-periplanar",
  },
  {
    kicker: '5.6', title: "E1 e a escolha de um caminho", sub: "o que o substrato e o reagente decidem",
    body: `
      <p class="lede">A <b>E1</b> começa como a SN1: o grupo de saída se ioniza na etapa lenta (velocidade = <i>k</i>[RX]). Depois uma base fraca, muitas vezes o solvente, retira um próton ao lado do carbocátion e a ligação π se forma. Ela segue a regra de Zaitsev e compete com a SN1, ganhando terreno em temperatura mais alta.</p>
      <p><b>Qual mecanismo?</b> Comece pelo substrato e depois veja o reagente:</p>
      <table class="data">
        <tr><th>substrato</th><th>base forte (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>bom nucleófilo, base fraca (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>fraco (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>metílico</td><td>SN2</td><td>SN2</td><td>lenta ou nenhuma</td></tr>
        <tr><td>primário</td><td>SN2 (E2 com base volumosa)</td><td>SN2</td><td>lenta ou nenhuma</td></tr>
        <tr><td>secundário</td><td>E2 na maioria</td><td>SN2</td><td>SN1 e E1, lentamente</td></tr>
        <tr><td>terciário</td><td>E2</td><td>SN1 e E1</td><td>SN1 e E1</td></tr>
      </table>
      <p>O calor favorece a eliminação em relação à substituição, porque a eliminação forma mais moléculas do que consome.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1: um próton sai do carbocátion",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "Bromometano (C com três H e Br, azul) com hidróxido (O, vermelho) chegando por trás.", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["lei de velocidade", 'k[RX][Nu⁻]']] },
  nu: { text: "As setas curvas: o par isolado do O forma a ligação C–O; o par da C–Br sai com o brometo.", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "Energia ao longo da reação: um estado de transição, nenhum intermediário.", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "Bromometano: nada bloqueia a parte de trás do carbono.", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "Bromoetano, um haleto primário: uma metila perto da parte de trás, ainda rápido.", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-Bromopropano, um haleto secundário: duas metilas congestionam a parte de trás.", facts: () => [['SN2', 'slow']] },
  tbu: { text: "Brometo de terc-butila: três metilas fecham a parte de trás do carbono. Sem SN2.", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "A velocidade com que cada nucleófilo desloca o brometo do CH₃Br, em relação à água, em escala logarítmica.", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "Hidróxido: um ânion, nucleófilo muito mais forte que a água.", facts: () => [["velocidade relativa", n(ho)]] },
  tbubr: { text: "Brometo de terc-butila em água. Primeiro a ligação C–Br se rompe sozinha; depois uma molécula de água se adiciona ao cátion.", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["lei de velocidade", 'k[RX]']] },
  cation: { text: "O cátion terc-butila: plano, sp², com um orbital p vazio aberto acima e abaixo.", facts: () => [['charge', "+1 no C"], ['faces', "2, igualmente abertas"]] },
  sn1e: { text: "Energia ao longo da reação: a primeira colina, a ionização, é a mais alta; o carbocátion fica no vale.", facts: () => [["etapa lenta", 'ionization']] },
  methyl: { text: "O cátion metila: sem ligações C–H vizinhas para ajudar. Instável demais para se formar em solução.", facts: () => [["C–H ao lado do C⁺", '0']] },
  primary: { text: "O cátion etila, primário: um grupo metila, três ligações C–H ao lado.", facts: () => [["C–H ao lado do C⁺", '3']] },
  secondary: { text: "O cátion isopropila, secundário: seis ligações C–H vizinhas.", facts: () => [["C–H ao lado do C⁺", '6']] },
  tertiary: { text: "O cátion terc-butila, terciário: nove ligações C–H vizinhas, o mais estável dos quatro.", facts: () => [["C–H ao lado do C⁺", '9']] },
  p0: { text: "O orbital p vazio do cátion metila.", facts: () => [] },
  p1: { text: "O orbital p vazio do cátion etila.", facts: () => [] },
  p2: { text: "O orbital p vazio do cátion isopropila.", facts: () => [] },
  p: { text: "O orbital p vazio do cátion terc-butila: as ligações C–H das três metilas cedem densidade eletrônica a ele.", facts: () => [] },
  count: { text: "Ligações C–H nos carbonos ao lado do carbono catiônico, três por grupo alquila.", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "Bromoetano com hidróxido. O H que a base retira (azul) está anti-periplanar ao Br.", facts: () => [["diedro H–C–C–Br", '180°'], ["lei de velocidade", 'k[RX][base]']] },
  anti: { text: "Três setas em uma etapa: a base retira o H, o par da C–H vira a ligação π, o par da C–Br sai com o Br.", facts: () => [["efeito isotópico", `${M.E2.kie}`]] },
  e2e: { text: "Energia ao longo da reação: uma etapa, como na SN2.", facts: () => [] },
  tbucation: { text: "O cátion terc-butila e uma molécula de água atuando como base.", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "O orbital p vazio. A ligação C–H alinhada com ele cede seu par para formar a ligação π.", facts: () => [] },
  arrows: { text: "Duas setas: o par isolado da água retira o próton; o par da C–H forma a C=C.", facts: () => [["lei de velocidade", "k[RX]: a ionização anterior é lenta"]] },
};

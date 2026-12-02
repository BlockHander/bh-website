// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Pele, ossos e articulações", sub: "os sistemas tegumentar e esquelético",
    body: `
      <p class="lede">A pele cobre o corpo e o esqueleto o sustenta. Os dois são órgãos vivos: a pele renova sua superfície mais ou menos a cada ${M.SKIN_WEEKS} semanas, e o osso é dissolvido e reconstruído ao longo da vida.</p>
      <p>A figura é um <b>osso longo</b>, mais comprido do que largo, como o fêmur ou o úmero, desenhado com a diáfise transparente:</p>
      ${tbl(['part', "o que é"], M.BONE.map(b => [b.name, b.does]))}
      <p>Os ossos fazem mais do que sustentar o corpo. Eles protegem órgãos (o crânio, as costelas), servem de alavancas para os músculos, armazenam cálcio e fosfato, guardam gordura na medula amarela e produzem células do sangue na medula vermelha (hematopoese), encontrada no osso esponjoso dos ossos do quadril, do esterno, das vértebras e das extremidades dos ossos longos.</p>
      <p>Este capítulo começa pela pele e suas camadas, depois passa ao tecido ósseo, a como os ossos crescem e se remodelam, ao esqueleto como um todo e às articulações onde os ossos se encontram.</p>
`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "Um osso longo",
  },
  {
    kicker: '2.1', title: "As camadas da pele", sub: "epiderme, derme e hipoderme",
    body: `
      <p class="lede">A pele, com seus pelos, unhas e glândulas, é o sistema tegumentar, o maior órgão do corpo. Ela tem duas camadas sobre uma terceira que a fixa.</p>
      <ul>
        <li>A <b>epiderme</b> é um epitélio estratificado pavimentoso queratinizado, sem vasos sanguíneos. Suas células, os <b>queratinócitos</b>, nascem por divisão na camada mais profunda e são empurradas para a superfície, enchendo-se da resistente proteína queratina e morrendo pelo caminho. A figura as mostra subindo e se achatando.</li>
        <li>A <b>derme</b> é um tecido conjuntivo rico em fibras colágenas e elásticas, que abriga os vasos sanguíneos, os nervos e os receptores do tato, os folículos pilosos e as glândulas sudoríparas e sebáceas.</li>
        <li>A <b>hipoderme</b> (camada subcutânea), abaixo da pele propriamente dita, é formada sobretudo por gordura: ela isola, armazena energia e prende a pele ao músculo que fica abaixo.</li>
      </ul>
      ${tbl(["estrato (de cima para baixo)", "o que há nele"], M.STRATA.map(x => [x.name, x.is]))}
      <p>A pele fina, que cobre a maior parte do corpo, tem quatro estratos; a pele espessa das palmas e das plantas tem cinco, com o estrato lúcido a mais. O estrato córneo descama e é renovado mais ou menos a cada ${M.SKIN_WEEKS} semanas.</p>
`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "A pele em corte",
  },
  {
    kicker: '2.1', title: "O que a pele faz, e as queimaduras", sub: "proteção, temperatura, vitamina D; a regra dos nove",
    body: `
      <p class="lede">A pele é uma barreira contra a perda de água, os micróbios e a luz ultravioleta, um órgão dos sentidos e uma das principais formas de o corpo controlar a temperatura.</p>
      <ul>
        <li><b>Temperatura</b>: quando o corpo está quente, as <b>glândulas sudoríparas écrinas</b> secretam suor, que esfria ao evaporar, e os vasos sanguíneos da derme se alargam para perder calor. Quando está frio, eles se estreitam.</li>
        <li>A <b>melanina</b>, produzida pelos melanócitos do estrato basal, absorve a luz ultravioleta e protege o DNA das células em divisão. A cor da pele depende de quanta melanina eles produzem, e não de quantos melanócitos existem.</li>
        <li><b>Vitamina D</b>: a luz ultravioleta B transforma uma molécula da pele, derivada do colesterol, em vitamina D, de que o corpo precisa para absorver o cálcio dos alimentos.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>A gravidade de uma queimadura depende da profundidade e da parte da superfície do corpo que ela cobre, o que define quanto líquido o paciente vai perder. A <b>regra dos nove</b> estima a área em um adulto: cabeça e pescoço 9%, cada braço 9%, a frente e as costas do tronco 18% cada, cada perna 18%, o períneo 1%, o que soma ${M.NINES_TOTAL}%.</p>
      <p>A figura queima um paciente hipotético região por região: ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}, com ${M.casePc(M.CASE.length)}% do corpo.</p>
`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "A regra dos nove",
  },
  {
    kicker: '2.2', title: "Tecido ósseo", sub: "osso compacto e esponjoso; o ósteon; as células ósseas",
    body: `
      <p class="lede">O osso é um tecido conjuntivo cuja matriz endureceu: as fibras de colágeno dão flexibilidade, e os cristais de fosfato de cálcio (hidroxiapatita) dão dureza.</p>
      <ul>
        <li>O <b>osso compacto</b> é denso e forma a casca externa de todo osso. Sua unidade é o <b>ósteon</b> (sistema de Havers): anéis de matriz chamados <b>lamelas</b> em volta de um <b>canal central</b>, que leva vasos sanguíneos e nervos. A figura abre um deles.</li>
        <li>O <b>osso esponjoso</b> preenche as extremidades dos ossos longos e o interior dos ossos chatos: uma rede de trabéculas finas, dispostas ao longo das linhas de tensão, mais leve que o osso compacto, com medula vermelha entre elas.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>Os osteócitos ficam em pequenos espaços (lacunas) entre as lamelas e se comunicam entre si, e com o canal central, por canais minúsculos chamados canalículos; assim os nutrientes passam de célula em célula através do osso duro.</p>
`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "Um ósteon, aberto",
  },
  {
    kicker: '2.2', title: "Crescimento e remodelação do osso", sub: "a placa epifisária; osteoclastos e osteoblastos; cálcio",
    body: `
      <p class="lede">O osso nunca está pronto. Os osteoclastos dissolvem o osso velho e os osteoblastos depositam osso novo, durante toda a vida, e assim o esqueleto se repara e acompanha as cargas que recebe.</p>
      <p>A figura mostra um ciclo de <b>remodelação</b>: um osteoclasto (vermelho) dissolve uma cavidade na superfície, liberando cálcio no sangue; depois os osteoblastos (azul) a preenchem com matriz nova, que endurece. O exercício com sustentação de peso inclina a balança para a construção, e é por isso que os ossos engrossam com o uso e afinam com o repouso na cama ou no espaço.</p>
      <p>O <b>crescimento em comprimento</b> acontece nas <b>placas epifisárias</b>, discos de cartilagem entre a diáfise e as extremidades. A cartilagem cresce do lado da epífise e é substituída por osso do lado da diáfise. Depois da puberdade, a cartilagem para de crescer, a placa é substituída por osso (a linha epifisária) e o osso não cresce mais. Os ossos crescem em largura pelos osteoblastos sob o periósteo.</p>
      <p>O osso também é o depósito de cálcio do corpo, com cerca de ${M.CA_PC}% dele, e dois hormônios recorrem a esse depósito para manter o cálcio do sangue estável por retroalimentação negativa:</p>
      <ul>
        <li>Quando o cálcio do sangue cai, as paratireoides liberam o <b>paratormônio (PTH)</b>: os osteoclastos ficam mais ativos e o cálcio passa do osso para o sangue.</li>
        <li>Quando o cálcio do sangue sobe, a tireoide libera a <b>calcitonina</b>, que desacelera os osteoclastos, e o cálcio fica no osso.</li>
      </ul>
`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "Osso reabsorvido e reconstruído",
  },
  {
    kicker: '2.3', title: "O esqueleto", sub: "axial e apendicular",
    body: `
      <p class="lede">O esqueleto adulto tem ${M.BONES.total} ossos, em duas divisões.</p>
      <ul>
        <li>O <b>esqueleto axial</b> (vermelho), com ${M.BONES.axial} ossos, é o eixo central do corpo: sustenta a cabeça e o tronco e protege o encéfalo, a medula espinal e os órgãos do tórax.</li>
        <li>O <b>esqueleto apendicular</b> (azul), com ${M.BONES.appendicular} ossos, é formado pelos membros e pelos <b>cíngulos</b> que os prendem: o cíngulo do membro superior (clavículas e escápulas) para os braços, e o cíngulo do membro inferior (os dois ossos do quadril) para as pernas.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>Os ossos também são classificados pela forma: <b>longos</b> (fêmur, falanges), <b>curtos</b> (os carpos do punho), <b>chatos</b> (esterno, calota craniana, costelas), <b>irregulares</b> (vértebras) e <b>sesamoides</b>, ossos que se formam dentro de tendões (a patela).</p>
      <p>Um recém-nascido tem mais ossos separados do que um adulto; vários deles, como os do crânio e o sacro, se fundem durante o crescimento.</p>
`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "Axial e apendicular",
  },
  {
    kicker: '2.4', title: "Articulações", sub: "fibrosas, cartilagíneas e sinoviais; os tipos de articulação sinovial",
    body: `
      <p class="lede">Uma articulação é o lugar onde dois ossos se encontram. As articulações são classificadas pelo que mantém os ossos unidos, o que em grande parte decide quanto elas podem se mover.</p>
      ${tbl(["classe estrutural", "ossos unidos por", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>A maioria das articulações dos membros é <b>sinovial</b>, e a figura flexiona uma delas, uma dobradiça como o joelho. As extremidades dos ossos são revestidas por <b>cartilagem articular</b> lisa; uma <b>cápsula articular</b> as envolve, revestida por uma membrana sinovial que secreta o <b>líquido sinovial</b> (azul), que lubrifica a articulação e nutre a cartilagem; os <b>ligamentos</b> unem osso a osso e mantêm a articulação estável.</p>
      ${tbl(["articulação sinovial", "move-se em", 'example'], M.SYNOVIAL)}
      <p>Os movimentos vêm em pares opostos: a <b>flexão</b> diminui o ângulo de uma articulação e a <b>extensão</b> o aumenta; a <b>abdução</b> afasta um membro da linha mediana e a <b>adução</b> o aproxima dela; a <b>rotação</b> gira um osso em torno do próprio eixo.</p>
`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "Uma articulação em dobradiça flexionando",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["em destaque agora", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["em destaque agora", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "A derme contém os folículos pilosos, os músculos eretores do pelo, que eriçam os pelos, os vasos sanguíneos e os receptores do tato.", facts: () => [["glândulas sebáceas", "sebáceas, que se abrem nos folículos"]] },
  sweat: { text: "Uma glândula sudorípara écrina: um novelo na derme e um ducto até a superfície. O suor, ao evaporar, esfria a pele.", facts: () => [["controlada por", "o hipotálamo, por meio dos nervos simpáticos"]] },
  body9: { text: "Um adulto, dividido pela regra dos nove.", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "As regiões queimadas de um paciente hipotético, somadas.", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "Um ósteon: lamelas concêntricas em volta de um canal central, abertas para mostrar os anéis.", facts: () => [["lamelas desenhadas", M.LAMELLAE], ["encontrado em", "osso compacto"]] },
  canal: { text: "O canal central: vasos sanguíneos e nervos ao longo do ósteon.", facts: () => [["ligada por", "canais perfurantes, transversais"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "Sangue passando pelo canal central.", facts: () => [["chega aos osteócitos", "pelos canalículos"]] },
  surface: { text: "Uma superfície óssea sendo remodelada: osso velho dissolvido, osso novo (azul) depositado.", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "Íons cálcio liberados pela reabsorção passam para o sangue. O PTH acelera isso quando o cálcio do sangue está baixo.", facts: () => [["o osso guarda", `cerca de ${M.CA_PC}% do cálcio do corpo`]] },
  axial: { text: `O esqueleto axial: ${M.BONES.axial} ossos.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `O esqueleto apendicular: ${M.BONES.appendicular} ossos.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "O osso superior da articulação.", facts: () => [["termina em", "côndilos revestidos de cartilagem"]] },
  tibiaJ: { text: "O osso inferior, balançando na dobradiça.", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "Cartilagem articular: cartilagem hialina lisa, sem vasos sanguíneos, nutrida pelo líquido sinovial.", facts: () => [["desgasta-se em", 'osteoarthritis']] },
  capsule: { text: "A cápsula articular: uma camada externa fibrosa e a membrana sinovial por dentro.", facts: () => [['encloses', "a cavidade articular"]] },
  fluid: { text: "Líquido sinovial: uma película fina e escorregadia que deixa as superfícies de cartilagem deslizarem.", facts: () => [["produzida por", "a membrana sinovial"]] },
  ligament: { text: "Os ligamentos unem osso a osso e impedem que a articulação se mova no sentido errado.", facts: () => [["os tendões, ao contrário,", "unem músculo a osso"]] },
};

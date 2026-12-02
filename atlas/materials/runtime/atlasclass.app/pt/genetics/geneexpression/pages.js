// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Do gene à proteína", sub: "transcrição, processamento, tradução",
    body: `
      <p class="lede">A sequência de bases de um gene se torna a sequência de aminoácidos de uma proteína em duas etapas: a <b>transcrição</b> copia o DNA em RNA, e a <b>tradução</b> lê o RNA três bases por vez.</p>
      <p>Crick chamou esse fluxo de informação, DNA → RNA → proteína, de dogma central. (Os retrovírus e a telomerase copiam RNA de volta em DNA, mas nenhuma célula traduz proteína de volta em ácido nucleico.)</p>
      <p>O capítulo começa com o experimento que ligou os genes às enzimas, depois acompanha um gene pela transcrição, pelo processamento do RNA, pelo código genético e pelo ribossomo.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "Um ribossomo lendo códons",
  },
  {
    kicker: '4.1', title: "Um gene, uma enzima", sub: "Beadle e Tatum",
    body: `
      <p class="lede">Em 1941, George Beadle e Edward Tatum irradiaram com raios X o bolor do pão <i>Neurospora</i> e coletaram mutantes que não conseguiam mais crescer em meio mínimo, embora crescessem se recebessem um nutriente específico.</p>
      <p>Seus alunos Adrian Srb e Norman Horowitz classificaram mutantes de <i>Neurospora</i> que precisavam de arginina (1944). Todos cresciam com arginina; alguns também com citrulina; alguns com citrulina ou ornitina. Três classes, no padrão abaixo:</p>
      <table class="data">
        <tr><th>mutante</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>O padrão se encaixa em uma via, ${M.PATH.steps.join(' → ')}, com cada classe bloqueada em uma etapa diferente: um mutante cresce com qualquer coisa produzida <i>depois</i> do seu bloqueio. A classe III só cresce com arginina, então está bloqueada na última etapa; a classe I cresce com ornitina, então seu bloqueio é anterior à ornitina.</p>
      <p>Cada mutação danificou um gene e eliminou uma enzima: a hipótese <b>um gene, uma enzima</b>, mais tarde refinada para um gene, um polipeptídeo, já que muitas proteínas são formadas por vários polipeptídeos feitos por genes diferentes, e alguns genes produzem RNAs que nunca são traduzidos.</p>
      <p>O método deles, ordenar uma via pelos intermediários que resgatam cada mutante, ainda é como os geneticistas dissecam uma via.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "Qual mutante cresce em quê",
  },
  {
    kicker: '4.2', title: "Transcrição", sub: "A RNA polimerase copia uma fita",
    body: `
      <p class="lede">A <b>RNA polimerase</b> se liga a um <b>promotor</b>, abre a dupla hélice e constrói um RNA complementar a uma das fitas, o <b>molde</b>, adicionando nucleotídeos à extremidade 3′ do RNA.</p>
      <p>Assim, o RNA tem a mesma sequência da outra fita, a fita <b>codificante</b> (não molde), com U no lugar de T. Para o gene deste capítulo:</p>
      <table class="data">
        <tr><td>fita codificante</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>fita molde</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>Ao contrário da DNA polimerase, a RNA polimerase não precisa de primer. Em <i>E. coli</i>, uma única RNA polimerase, guiada por um fator σ, encontra os promotores por duas sequências curtas a montante do início: a caixa −35 (consenso ${M.PROMOTER.m35}) e a caixa −10 (${M.PROMOTER.m10}), separadas por cerca de ${M.PROMOTER.spacer} pb. Quanto mais próximo do consenso é um promotor, mais vezes ele inicia a transcrição.</p>
      <p>A transcrição termina em um <b>terminador</b>. Em bactérias, um comum é um grampo rico em GC no RNA seguido de uma sequência de U, que afrouxa o híbrido RNA–DNA até ele se desfazer.</p>
      <p>Os eucariotos têm três RNA polimerases nucleares: I (a maior parte do rRNA), II (mRNA) e III (tRNA, rRNA 5S). A Pol II não encontra os promotores sozinha: os fatores gerais de transcrição se reúnem primeiro, em muitos promotores sobre uma caixa TATA (consenso ${M.PROMOTER.tata}) cerca de 25–30 pb a montante.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "A RNA polimerase se movendo ao longo de um gene",
  },
  {
    kicker: '4.3', title: "Processamento do RNA", sub: "cap, cauda e splicing",
    body: `
      <p class="lede">O primeiro transcrito de um gene eucariótico, o pré-mRNA, é processado no núcleo antes de ser exportado e traduzido.</p>
      <p><b>Cap 5′:</b> uma 7-metilguanosina ligada ao primeiro nucleotídeo por uma incomum ponte trifosfato 5′–5′. Ela protege a extremidade 5′ e ajuda o ribossomo a encontrar o mRNA.</p>
      <p><b>Cauda poli(A) 3′:</b> o RNA é cortado depois de um sinal AAUAAA e cerca de ${M.SPLICE.tail} A são adicionados, sem molde. A cauda auxilia a exportação e define quanto tempo o mRNA dura.</p>
      <p><b>Splicing:</b> os genes são divididos em <b>éxons</b>, que são mantidos, e <b>íntrons</b>, que são removidos. O spliceossomo, formado por pequenos RNAs e proteínas, reconhece um íntron por GU em sua extremidade 5′, AG em sua extremidade 3′ e um A do ponto de ramificação entre elas, forma com ele uma alça em laço e une os éxons.</p>
      <p>Na figura, um pré-mRNA de ${big(M.PRE_NT)} nucleotídeos (éxons ${M.SPLICE.exons.join(', ')}; íntrons ${M.SPLICE.introns.join(', ')}) se torna um mRNA de ${M.EXON_NT} mais cap e cauda. Em genes humanos, os íntrons geralmente superam de longe os éxons.</p>
      <p>O <b>splicing alternativo</b> une éxons diferentes do mesmo gene, de modo que um gene pode produzir várias proteínas. Mais de 90% dos genes humanos com vários éxons sofrem splicing de mais de uma forma. Um gene com <i>k</i> éxons opcionais, cada um dentro ou fora, tem 2<sup><i>k</i></sup> mRNAs possíveis. O recorde é o <i>Dscam</i> da mosca-da-fruta, com grupos de ${M.DSCAM_CLUSTERS.join(', ')} éxons alternativos, um escolhido de cada: ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} proteínas possíveis.</p>
      <p>Os mRNAs bacterianos não têm cap, os íntrons são raros e a tradução pode começar enquanto o RNA ainda está sendo feito (4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "Íntrons removidos, éxons unidos",
  },
  {
    kicker: '4.4', title: "O código genético", sub: "três bases por aminoácido",
    body: `
      <p class="lede">Quatro bases precisam soletrar vinte aminoácidos. Pares dão apenas 4<sup>2</sup> = 16 palavras; trincas dão 4<sup>3</sup> = 64, o bastante e com folga.</p>
      <p>Em 1961, Crick, Brenner e colaboradores mostraram que o código é lido em trincas, a partir de um ponto fixo, sem intervalos. Em um gene de fago, adicionar ou eliminar uma base (uma mudança de quadro) o destruía, mas três adições, ou três eliminações, próximas entre si, muitas vezes o restauravam.</p>
      <p>No mesmo ano, Marshall Nirenberg e Heinrich Matthaei colocaram um RNA sintético, poli(U), em um sistema de tradução livre de células e obtiveram polifenilalanina: UUU significa Phe. Em 1966, todos os 64 códons haviam sido atribuídos.</p>
      <table class="data">
        <tr><td>códons</td><td>64</td></tr>
        <tr><td>códons de sentido</td><td>${M.SENSE}, para 20 aminoácidos</td></tr>
        <tr><td>códons de parada</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>códon de início</td><td>AUG (Met)</td></tr>
      </table>
      <p>O código é <b>degenerado</b> (redundante): a maioria dos aminoácidos tem vários códons, Leu, Ser e Arg seis cada, Met e Trp um. Códons sinônimos geralmente diferem na terceira base. Ele é <b>quase universal</b>: as mitocôndrias e alguns organismos leem um ou dois códons de modo diferente.</p>
      <p>Cada trecho de RNA pode ser lido em três <b>quadros de leitura</b>; o códon de início escolhe um. A figura lê uma sequência de três maneiras:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>quadro ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "Uma sequência, três quadros",
  },
  {
    kicker: '4.5', title: "Translação", sub: "o ribossomo e o tRNA",
    body: `
      <p class="lede">O <b>ribossomo</b> se move ao longo do mRNA de 5′ → 3′, um códon por vez, e une os aminoácidos que os <b>RNAs transportadores</b> trazem até ele.</p>
      <p>Cada tRNA tem um <b>anticódon</b>, três bases que pareiam com um códon, de forma antiparalela, e carrega o aminoácido correspondente em sua extremidade 3′. As enzimas chamadas aminoacil-tRNA sintetases, uma por aminoácido, ligam o aminoácido certo aos tRNAs certos: são elas, e não o ribossomo, que fazem a decodificação.</p>
      <p>Uma célula precisa de menos de 61 tipos de tRNA, porque o pareamento na terceira base do códon é frouxo, a <b>oscilação</b> (wobble). Um G na primeira posição (5′) do anticódon pareia com C ou U; a inosina (I) nessa posição pareia com U, C ou A.</p>
      <p>Os ribossomos são duas subunidades de rRNA e proteína: 30S e 50S em bactérias (juntas 70S), 40S e 60S em eucariotos (80S). Três sítios de tRNA ficam entre elas:</p>
      <table class="data">
        <tr><td>sítio A</td><td>o aminoacil-tRNA que chega</td></tr>
        <tr><td>sítio P</td><td>o tRNA que segura a cadeia em crescimento</td></tr>
        <tr><td>sítio E</td><td>o tRNA vazio, a caminho da saída</td></tr>
      </table>
      <p><b>Iniciação:</b> a subunidade menor, um tRNA iniciador (Met; formil-Met em bactérias) e o códon de início se reúnem, e depois a subunidade maior se junta. <b>Alongamento:</b> um tRNA entra no sítio A; o rRNA da subunidade maior, uma ribozima, transfere a cadeia para o aminoácido dele; o ribossomo avança um códon. <b>Terminação:</b> um fator de liberação lê um códon de parada e a cadeia é liberada.</p>
      <p>O mRNA da figura, 5′-${cod(G.mrna)}-3′, dá ${G.protein.join('-')}. Cada aminoácido custa ${M.TL.bondsPerAA} ligações de alta energia: 2 para carregar seu tRNA, 1 GTP para trazê-lo, 1 para avançar. Um ribossomo bacteriano adiciona cerca de ${M.TL.rateBact.join('–')} aminoácidos por segundo; um eucariótico, alguns poucos.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "Alongamento, códon por códon",
  },
  {
    kicker: '4.6', title: "Muitas cópias ao mesmo tempo", sub: "transcrição e tradução acopladas",
    body: `
      <p class="lede">Uma bactéria não tem núcleo, então os ribossomos se ligam a um mRNA enquanto a RNA polimerase ainda o está produzindo.</p>
      <p>Em 1970, Oscar Miller e colaboradores espalharam genes de <i>E. coli</i> em grades de microscópio eletrônico e viram exatamente a imagem da figura: uma fita de DNA com RNA polimerases ao longo dela, um mRNA pendurado em cada uma, mais longo quanto mais longe a polimerase foi, e cada mRNA cravejado de ribossomos.</p>
      <p>Uma fileira de ribossomos em um mesmo mRNA é um <b>polirribossomo</b> (polissomo). Os mRNAs eucarióticos também carregam polissomos, no citoplasma, depois de processados e exportados.</p>
      <p>O acoplamento permite que as bactérias regulem um gene por meio da tradução enquanto ele é transcrito, como na atenuação do operon <i>trp</i> (capítulo 5). Significa também que os mRNAs bacterianos têm vida curta, muitas vezes apenas minutos, de modo que a proteína que a célula produz acompanha de perto a transcrição.</p>
      <table class="data">
        <tr><th></th><th>bactérias</th><th>eucariotos</th></tr>
        <tr><td>onde é traduzido</td><td>durante a transcrição</td><td>citoplasma, após a exportação</td></tr>
        <tr><td>cap e cauda</td><td>não</td><td>sim</td></tr>
        <tr><td>íntrons</td><td>raros</td><td>comuns</td></tr>
        <tr><td>genes por mRNA</td><td>geralmente vários (operons)</td><td>geralmente um</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "Polimerases seguidas por ribossomos",
  },
];

export const PLATES = {
  mrna: { text: "O mRNA, lido de 5′ → 3′ em códons.", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "O ribossomo: uma subunidade menor sobre o mRNA e uma maior acima, com os sítios A, P e E para os tRNAs entre elas.", facts: s => [["códon no sítio P", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "tRNAs (azul). O que chega se encaixa no códon do sítio A; o do sítio P segura a cadeia; o vazio sai pelo E.", facts: () => [["códons de sentido", `${M.SENSE}`], ['pairing', "anticódon com códon, antiparalelos"]] },
  chain: { text: "O polipeptídeo, com o primeiro aminoácido (Met) escuro, crescendo um aminoácido por códon.", facts: s => [["até agora", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "A via da arginina: cada seta é uma reação catalisada por uma enzima, o produto de um gene.", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "Cada classe de mutante em cada meio. Um mutante cresce com qualquer intermediário produzido depois da sua etapa bloqueada.", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "O gene: a fita codificante em cima, a fita molde embaixo. Só a molde é lida.", facts: () => [["codificadora 5′→3′", G.coding], ["molde 3′→5′", G.template]] },
  promoter: { text: "O promotor (azul), onde a polimerase se liga e o DNA se abre pela primeira vez, e o terminador (cinza), onde ela se solta.", facts: () => [["caixa −35", M.PROMOTER.m35], ["caixa −10", M.PROMOTER.m10], ["caixa TATA", M.PROMOTER.tata]] },
  rnap: { text: "A RNA polimerase mantendo aberta uma bolha de DNA não pareado e adicionando ribonucleotídeos à extremidade 3′ do RNA.", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["precisa de um primer", 'no']] },
  txRNA: { text: "O transcrito, crescendo a partir de sua extremidade 5′ para fora da polimerase.", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "Os éxons (vermelho), mantidos e unidos ponta a ponta.", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "Os íntrons, em alça e removidos pelo spliceossomo. Cada um começa com GU e termina com AG.", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "O cap 5′ (bola azul) e a cauda poli(A) (fita azul), adicionados no núcleo.", facts: () => [['cap', "7-metilguanosina, 5′–5′"], ['tail', `≈ ${M.SPLICE.tail} A`]] },
  frameRNA: { text: "Um mRNA curto. Nada nele marca onde um códon termina e o próximo começa.", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "Os códons do quadro que está sendo lido, alternadamente brancos e azuis, com o aminoácido que cada um significa embaixo.", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "Um gene bacteriano, com o promotor à esquerda.", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "RNA polimerases seguindo umas às outras ao longo do gene. Quanto mais adiante, mais longo o mRNA atrás dela.", facts: () => [["à vista", `${M.POLY.rnas}`]] },
  polysomes: { text: "Ribossomos (azul) ligados a cada mRNA em crescimento: a tradução começa antes de a transcrição terminar.", facts: () => [['seen', "Miller, Hamkalo e Thomas, 1970"]] },
};

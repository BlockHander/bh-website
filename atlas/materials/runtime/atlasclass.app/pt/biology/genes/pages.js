// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Expressão e regulação gênica", sub: "do DNA à proteína",
    body: `
      <p class="lede">Um gene é um trecho de DNA cuja sequência de bases determina um RNA e, geralmente, uma proteína. Expressá-lo envolve duas etapas: a <b>transcrição</b>, de DNA para RNA, e a <b>tradução</b>, de RNA para proteína.</p>
      <p>A figura é um pedaço da dupla hélice, girando. As duas fitas são mantidas unidas pelos pares de bases no meio, e a ordem dessas bases é a informação.</p>
      <p>Este capítulo acompanha essa informação: como o DNA é construído (6.1) e copiado (6.2), como um gene é lido em RNA (6.3) e em proteína (6.4), como as células decidem quais genes ler (6.5, 6.6), o que acontece quando a sequência muda (6.7) e como um laboratório corta, copia e separa o DNA (6.8).</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "A dupla hélice",
  },
  {
    kicker: '6.1', title: "DNA e RNA", sub: "estrutura do DNA e do RNA",
    body: `
      <p class="lede">O DNA, e em alguns vírus o RNA, é a informação hereditária de uma célula. Ambos são cadeias de <b>nucleotídeos</b>: um açúcar, um fosfato e uma base nitrogenada.</p>
      <p>Açúcares e fosfatos se alternam e formam o <b>esqueleto</b>. Cada fita tem uma direção: uma extremidade <b>5′</b> com um fosfato livre e uma extremidade <b>3′</b> com um –OH livre no açúcar. As duas fitas do DNA correm em sentidos opostos, <b>antiparalelas</b>, e se enrolam em uma dupla hélice.</p>
      <p>As bases se pareiam no meio por ligações de hidrogênio: <b>A com T</b> (duas ligações) e <b>G com C</b> (três). A e G são <b>purinas</b>, com dois anéis; C, T e U são <b>pirimidinas</b>, com um. Todo par é formado por uma purina e uma pirimidina, então a hélice mantém a mesma largura (cerca de 2 nm), dando uma volta a cada ${M.HELIX.turn} pares de bases.</p>
      <p><b>Regra de Chargaff.</b> Por causa do pareamento, o DNA de fita dupla tem A = T e G = C. Se uma amostra tem ${M.CHARGAFF.A}% de A, ela tem ${M.CHARGAFF.T}% de T, e os ${100 - 2 * M.CHARGAFF.A}% restantes se dividem igualmente: ${M.CHARGAFF.G}% de G e ${M.CHARGAFF.C}% de C.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>açúcar</td><td>desoxirribose</td><td>ribose</td></tr>
        <tr><td>bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>fitas</td><td>duas, uma dupla hélice</td><td>geralmente uma</td></tr>
      </table>
      <p>Os procariotos guardam o DNA em um cromossomo <b>circular</b>; os eucariotos, em vários cromossomos <b>lineares</b>, enrolados em proteínas histonas no núcleo. Ambos podem ter <b>plasmídeos</b>: pequenos DNAs circulares de fita dupla fora do cromossomo.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA e uma fita de RNA",
  },
  {
    kicker: '6.2', title: "Copiando o DNA", sub: "replicação",
    body: `
      <p class="lede">A replicação é <b>semiconservativa</b>: cada nova dupla hélice mantém uma fita antiga e ganha uma nova, construída sobre ela como molde por pareamento de bases.</p>
      <p>Na <b>forquilha de replicação</b>, a <b>helicase</b> desenrola a hélice parental, rompendo as ligações de hidrogênio entre as bases. A <b>topoisomerase</b>, à frente da forquilha, alivia a torção causada pelo desenrolamento.</p>
      <p>A <b>DNA polimerase</b> adiciona nucleotídeos apenas à extremidade 3′ de uma fita, então uma fita nova cresce somente no sentido 5′→3′. Além disso, ela não consegue iniciar uma fita do nada: precisa de um curto <b>primer de RNA</b> (azul) para continuar a construção.</p>
      <p>Os dois moldes correm em sentidos opostos, então as duas fitas novas (vermelho) são feitas de maneiras diferentes:</p>
      <table class="data">
        <tr><th></th><th>fita líder</th><th>fita atrasada</th></tr>
        <tr><td>direção</td><td>em direção à forquilha</td><td>para longe da forquilha</td></tr>
        <tr><td>síntese</td><td>contínua, um primer</td><td>em pedaços, um primer cada</td></tr>
      </table>
      <p>Os pedaços da fita atrasada são os <b>fragmentos de Okazaki</b>. Seus primers de RNA são substituídos por DNA, e a <b>DNA ligase</b> sela as lacunas entre eles, formando uma fita contínua.</p>
      <p>A DNA polimerase também revisa o que faz, então os erros de replicação são raros, embora nunca zero: os que permanecem são mutações (6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Uma forquilha de replicação",
  },
  {
    kicker: '6.3', title: "Do DNA ao RNA", sub: "transcrição e processamento do RNA",
    body: `
      <p class="lede">Na <b>transcrição</b>, a RNA polimerase abre o DNA em um gene e constrói uma cópia de RNA de uma das fitas.</p>
      <p>Ela se liga ao <b>promotor</b>, lê a <b>fita molde</b> no sentido 3′→5′ e constrói o RNA no sentido 5′→3′, pareando A com U, T com A, G com C e C com G. Ela para em um terminador. O RNA tem a sequência da outra fita, a <b>fita codificante</b>, com U no lugar de T.</p>
      <table class="data">
        <tr><th>fita codificante 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>fita molde 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>Três tipos de RNA participam da produção de uma proteína: o <b>mRNA</b> leva a mensagem do gene; o <b>tRNA</b> traz os aminoácidos; o <b>rRNA</b> forma o núcleo do ribossomo.</p>
      <p><b>Processamento.</b> Nos eucariotos, o primeiro transcrito, o pré-mRNA, é modificado no núcleo antes de sair: um <b>cap 5′</b> (um nucleotídeo de guanina modificado) e uma <b>cauda poli-A</b> são adicionados, protegendo-o e ajudando na tradução, e os <b>íntrons</b> são removidos por splicing enquanto os <b>éxons</b> são unidos. O pré-mRNA abaixo tem ${M.PRE_NT} nucleotídeos; seus éxons somam ${M.EXON_NT}.</p>
      <p>Por <b>splicing alternativo</b>, um gene pode gerar mRNAs diferentes, e portanto proteínas diferentes, dependendo de quais éxons são mantidos.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "Transcrição, depois splicing",
  },
  {
    kicker: '6.4', title: "Do RNA à proteína", sub: "tradução",
    body: `      <p class="lede">Na <b>tradução</b>, um ribossomo lê um mRNA três bases por vez, um <b>códon</b> para cada aminoácido.</p>
      <p><b>Iniciação.</b> A subunidade menor se liga ao mRNA e encontra o <b>códon de iniciação</b>, AUG; o primeiro tRNA, que carrega metionina, pareia com ele; a subunidade maior se junta.</p>
      <p><b>Alongamento.</b> Cada tRNA tem um <b>anticódon</b> que pareia com um códon e carrega o aminoácido desse códon. Um novo tRNA entra no sítio A; o ribossomo une a cadeia em crescimento ao aminoácido por uma <b>ligação peptídica</b>; o ribossomo avança um códon em direção à extremidade 3′, e o tRNA vazio sai pelo sítio E.</p>
      <p><b>Terminação.</b> Em um <b>códon de parada</b> (UAA, UAG, UGA) nenhum tRNA pareia; um fator de liberação solta o polipeptídio.</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>aminoácido</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>O código é lido na tabela do código genético e é quase <b>universal</b>: os mesmos códons significam os mesmos aminoácidos em bactérias e em pessoas, e por isso um gene humano pode ser expresso em uma bactéria. Ele também é redundante: 61 códons para 20 aminoácidos.</p>
      <p>Em procariotos, os ribossomos traduzem um mRNA enquanto ele ainda está sendo transcrito. Os <b>retrovírus</b>, como o HIV, primeiro invertem o fluxo: a transcriptase reversa copia o RNA viral em DNA, que se integra ao genoma do hospedeiro.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "Um ribossomo percorrendo um mRNA",
  },
  {
    kicker: '6.5', title: "Ligando e desligando genes", sub: "regulação da expressão gênica",
    body: `      <p class="lede">Uma célula não expressa todos os seus genes o tempo todo. As <b>sequências reguladoras</b> do DNA se ligam a <b>proteínas reguladoras</b>, que aumentam ou diminuem a transcrição.</p>
      <p><b>O óperon <i>lac</i></b> de <i>E. coli</i> é um <b>óperon</b>: genes de uma mesma função (usar a lactose) sob um só promotor e um só <b>operador</b>, transcritos em um só mRNA. Ele é <b>induzível</b>, normalmente desligado:</p>
      <table class="data">
        <tr><th>condição</th><th>repressor</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>O <b>repressor</b>, produzido pelo gene separado <i>lacI</i>, fica sobre o operador e bloqueia a RNA polimerase. Quando há lactose, a alolactose (formada a partir dela) se liga ao repressor e muda sua forma; ele se solta, e os genes são transcritos. (A transcrição é mais intensa quando a glicose também está escassa.)</p>
      <p><b>O óperon <i>trp</i></b> é <b>reprimível</b>, normalmente ligado. Seu repressor é produzido inativo; quando há muito triptofano, ele se liga ao repressor, o repressor se liga ao operador, e os genes de síntese do triptofano se desligam.</p>
      <p>As <b>mudanças epigenéticas</b> regulam os genes sem alterar a sequência. A <b>acetilação</b> das histonas afrouxa o DNA enrolado nelas e permite a transcrição; a <b>metilação</b> do DNA geralmente o silencia. Essas marcas são reversíveis e podem ser transmitidas quando as células se dividem.</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "O operon lac",
  },
  {
    kicker: '6.6', title: "Um genoma, muitos tipos de células", sub: "expressão gênica e especialização celular",
    body: `      <p class="lede">Quase todas as células do seu corpo têm os mesmos genes. As células diferem porque expressam genes diferentes.</p>
      <p>Um gene eucariótico é ativado por <b>fatores de transcrição</b>. Os fatores gerais ajudam a RNA polimerase a se ligar ao <b>promotor</b>. <b>Ativadores</b> específicos se ligam a <b>acentuadores</b> (enhancers), que podem estar a milhares de bases de distância; o DNA se curva para que o ativador toque a maquinaria no promotor, e a transcrição aumenta. Os repressores se ligam e a bloqueiam.</p>
      <p>Na figura: a cromatina está condensada e silenciosa; grupos acetil (vermelhos) afrouxam as histonas; um ativador (azul) se liga ao acentuador, o DNA forma uma alça e os mRNAs são produzidos.</p>
      <table class="data">
        <tr><th>célula</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Cada tipo de célula tem seu próprio conjunto de fatores de transcrição e, portanto, seu próprio conjunto de genes e proteínas ativos. Genes que compartilham uma sequência reguladora respondem ao mesmo fator, então um único sinal pode ativar todo um programa de uma vez.</p>
      <p>A expressão também é ajustada depois da transcrição: os <b>RNAs pequenos</b> (como os microRNAs) pareiam com certos mRNAs e bloqueiam sua tradução ou os fazem ser destruídos.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "Um enhancer faz uma alça até o promotor",
  },
  {
    kicker: '6.7', title: "Quando a sequência muda", sub: "mutações",
    body: `      <p class="lede">Uma <b>mutação</b> é uma alteração na sequência do DNA. Ela pode mudar a proteína que um gene produz e, assim, o fenótipo.</p>
      <p>A figura muta o mRNA ${cod(M.MUT.wt)}, que codifica ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>mutação</th><th>códon</th><th>proteína</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p>Uma substituição <b>silenciosa</b> muda um códon para outro do mesmo aminoácido. Uma substituição de <b>sentido trocado</b> (missense) muda um aminoácido: GAG → GUG, glutamato para valina, é a mutação da anemia falciforme na hemoglobina. Uma substituição <b>sem sentido</b> (nonsense) cria um códon de parada e encurta a proteína. A inserção ou deleção de uma base é uma <b>mudança no quadro de leitura</b>: todos os códons depois dela são lidos no quadro errado.</p>
      <p>As mutações surgem de erros na replicação ou no reparo, e de radiação e substâncias químicas. Elas são aleatórias em relação ao que o organismo precisa; seu efeito pode ser prejudicial, neutro ou benéfico, dependendo do ambiente. Elas são a fonte original da variação genética.</p>
      <p>Cromossomos inteiros também mudam: a <b>não disjunção</b> na meiose dá a um gameta um cromossomo a mais ou a menos, como na trissomia do 21 (síndrome de Down). As bactérias também ganham genes lateralmente: <b>transformação</b> (captação de DNA), <b>transdução</b> (levado por um vírus), <b>conjugação</b> (de célula para célula) e <b>transposição</b> (genes que se movem dentro de um genoma).</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "Quatro mutações de um mesmo gene",
  },
  {
    kicker: '6.8', title: "Lendo e copiando o DNA", sub: "biotecnologia",
    body: `      <p class="lede">Quatro métodos de laboratório decorrem do que o DNA é.</p>
      <p>A <b>eletroforese em gel</b> separa o DNA por tamanho. O DNA é negativo (por causa dos fosfatos), então, em um campo elétrico, ele corre para o polo +; o gel retém mais os fragmentos longos que os curtos, e assim os mais curtos viajam mais longe. Um <b>marcador de peso molecular</b> (ladder) de tamanhos conhecidos é aplicado ao lado das amostras. A distância diminui de forma constante com o logaritmo do tamanho:</p>
      <table class="data">
        <tr><th>tamanho (pb)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>distância (mm)</th>${gelRows}</tr>
      </table>
      <p>Uma banda a ${M.UNKNOWN.d} mm do poço fica entre as bandas de 500 e 300 pb; lendo-a na reta, obtém-se cerca de ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} pb. Na figura, as bandas da amostra da cena do crime coincidem com as do suspeito 2.</p>
      <p>A <b>PCR</b> (reação em cadeia da polimerase) copia um trecho escolhido de DNA: aquece-se a ${M.PCR.steps[0][1]} °C para separar as fitas, resfria-se a cerca de ${M.PCR.steps[1][1]} °C para que os primers se liguem dos dois lados do alvo e, depois, a ${M.PCR.steps[2][1]} °C para que uma DNA polimerase resistente ao calor os estenda. Cada ciclo dobra o alvo: ${M.PCR.cycles} ciclos transformam uma cópia em ${M.copies(M.PCR.cycles)}, e 30 ciclos em cerca de ${(M.copies(30) / 1e9).toFixed(2)} bilhões.</p>
      <p>A <b>transformação bacteriana</b> coloca um gene em bactérias por meio de um plasmídeo, muitas vezes com um gene de resistência a antibiótico, de modo que só as células transformadas cresçam em uma placa com o antibiótico.</p>
      <p>O <b>sequenciamento de DNA</b> lê a ordem das bases.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "Um gel e a duplicação na PCR",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "Cada esqueleto é açúcar, fosfato, açúcar, fosfato. Os fosfatos têm carga negativa. Uma fita vai de 5′→3′ da esquerda para a direita, a outra da direita para a esquerda.", facts: s => [['strands', "2, antiparalelas"], ['turned', deg(s.c)]] },
  pairs: { text: "A pareia com T por duas ligações de hidrogênio, G com C por três. Cada par é formado por uma purina (A, G: dois anéis) e uma pirimidina (T, C: um anel).", facts: () => [["pares de bases mostrados", M.HELIX.seq.length], ["por volta", M.HELIX.turn], ["avanço por par", `${M.HELIX.rise} nm`]] },
  rna: { text: "O RNA geralmente é uma fita simples: ribose no lugar da desoxirribose, uracila (U) no lugar da timina. Ele se dobra sobre si mesmo em vez de parear com uma fita parceira.", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "As duas fitas antigas, separadas. Cada uma é um molde: suas bases decidem quais nucleotídeos são adicionados em frente a elas.", facts: () => [["bases molde mostradas", 'grey'], ["mantida em cada nova hélice", "1 fita antiga"]] },
  leading: { text: "A fita produzida em direção à forquilha, de forma contínua, a partir de um único primer. Seu molde vai de 3′→5′ em direção à forquilha.", facts: () => [['grows', "5′→3′, em direção à forquilha"], ['primers', '1']] },
  lagging: { text: "A fita produzida no sentido oposto ao da forquilha, em curtos fragmentos de Okazaki, cada um a partir de seu próprio primer, unidos depois pela ligase.", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′, afastando-se da forquilha"], ["fragmento mais recente", `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% produzido`]]; } },
  primer: { text: "A DNA polimerase não consegue iniciar uma nova fita; ela só consegue estender uma. Um curto primer de RNA fornece uma extremidade 3′ para ela estender. Os primers são substituídos depois por DNA.", facts: () => [["feito de", 'RNA'], ["na fita descontínua", "um por fragmento"]] },
  pol: { text: "A DNA polimerase adiciona nucleotídeos à extremidade 3′ da nova fita, combinando cada um com o molde, e faz a revisão à medida que avança.", facts: () => [['direction', "nova fita 5′→3′"], ['needs', "um molde e um primer"]] },
  helicase: { text: "A helicase desenrola a dupla hélice na forquilha, separando as fitas ao romper as ligações de hidrogênio entre os pares de bases.", facts: () => [['breaks', "ligações de hidrogênio entre bases"]] },
  topo: { text: "O desenrolamento supertorce o DNA à frente da forquilha. A topoisomerase o corta, desfaz a torção e o religa, aliviando a tensão.", facts: () => [['acts', "à frente da forquilha"]] },
  ligase: { text: "Depois que um primer é substituído, resta uma falha no esqueleto entre dois fragmentos. A DNA ligase a sela com uma ligação covalente.", facts: () => [['joins', "fragmentos de Okazaki"]] },
  template: { text: "Apenas uma fita de um gene é lida: a fita molde, de 3′→5′. A outra, a fita codificante, tem a mesma sequência do RNA, com T no lugar de U.", facts: () => [["codificadora 5′→3′", sp(G.coding)], ["molde 3′→5′", sp(G.template)]] },
  rnap: { text: "A RNA polimerase se liga ao promotor, abre uma bolha no DNA e adiciona nucleotídeos de RNA no sentido 5′→3′. Ao contrário da DNA polimerase, ela não precisa de primer.", facts: s => { const t = M.txState(s.c); return [["RNA produzido", `${Math.round(t.u * G.mrna.length)} de ${G.mrna.length} nt`]]; } },
  transcript: { text: "O RNA cresce a partir da extremidade 5′; cada novo nucleotídeo pareia com o molde enquanto é adicionado, e depois o RNA se desprende.", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["até agora", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "O pré-mRNA eucariótico é processado no núcleo: são adicionados um cap 5′ e uma cauda poli-A, os íntrons são cortados e os éxons são unidos.", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["éxons mantidos", `${M.EXON_NT} nt`], ["íntrons removidos", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "A mensagem, lida de 5′→3′ a partir do códon de iniciação AUG, em códons de três bases que não se sobrepõem.", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Duas subunidades de rRNA e proteína. O sítio A recebe o tRNA que chega, o sítio P guarda o tRNA com a cadeia, o sítio E é a saída.", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["códon no sítio A", n.A]]; } },
  trna: { text: "Cada tRNA carrega um aminoácido e tem um anticódon complementar ao códon desse aminoácido.", facts: s => { const n = tlNow(s); return [["códon no sítio A", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "nenhum: um fator de liberação" : M.CODE[n.A]]]; } },
  chain: { text: "O polipeptídio cresce a partir da extremidade amino (N); cada aminoácido é unido à cadeia por uma ligação peptídica formada no ribossomo.", facts: s => [["até agora", tlNow(s).chain]] },
  lacdna: { text: "O óperon lac: um promotor e um operador, depois lacZ, lacY e lacA, todos transcritos juntos em um único mRNA. lacI, com seu próprio promotor, produz o repressor.", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "Uma curta sequência de DNA entre o promotor e os genes. Com o repressor ligado a ela, a RNA polimerase não consegue passar.", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ codifica a β-galactosidase (quebra a lactose em glicose e galactose), lacY uma permease (deixa a lactose entrar) e lacA uma transacetilase.", facts: s => [["sendo transcrito", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "Produzido o tempo todo por lacI. Sozinho, ele se liga ao operador. Com a alolactose ligada, sua forma muda e ele se solta.", facts: s => { const L = lacNow(s); return [["alolactose ligada", L.bound ? 'yes' : 'no'], ["no operador", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "Quando a lactose entra, um pouco dela é convertido em alolactose, o indutor: o sinal que liga o óperon.", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "A RNA polimerase se liga ao promotor; ela só pode avançar para os genes quando o operador está livre.", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "Um único mRNA carrega os três genes (policistrônico), então suas proteínas são produzidas juntas.", facts: () => [["genes nele", "lacZ, lacY, lacA"]] },
  chromatin: { text: "Nos eucariotos, o DNA está enrolado em proteínas histonas, formando nucleossomos. A cromatina muito compactada é difícil de ser alcançada pela RNA polimerase.", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "Grupos acetil adicionados às histonas enfraquecem sua ligação ao DNA; a cromatina se afrouxa e o gene pode ser transcrito. Uma mudança epigenética: reversível e sem alteração na sequência.", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "Um fator de transcrição específico, um ativador, se liga a um potenciador (enhancer) distante do gene. O DNA forma uma alça para que ele possa tocar o complexo da polimerase no promotor.", facts: s => [["ativador ligado", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA em alça", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "A RNA polimerase e os fatores gerais de transcrição se reúnem no promotor. Sem ativadores, eles transcrevem lentamente, se é que transcrevem.", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "Os mRNAs deste gene são produzidos apenas em células que têm o ativador, e somente enquanto a cromatina está aberta.", facts: s => [["produzido agora", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "O mRNA normal, dividido em códons a partir do AUG.", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "O mesmo mRNA com uma base trocada ou uma base adicionada. A base em vermelho é a mutação.", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "Cada esfera é um aminoácido; as esferas vermelhas diferem da proteína normal.", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "As amostras são colocadas em poços na extremidade −. Com a corrente ligada, o DNA, negativo, corre em direção à extremidade + pela malha do gel.", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "Cada banda é formada por muitos fragmentos de DNA do mesmo tamanho. Fragmentos menores se movem mais longe.", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "Fragmentos de tamanho conhecido, corridos no mesmo gel, para ler os tamanhos dos outros.", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "Aquecer para separar as fitas, resfriar para os primers se ligarem, aquecer um pouco para a polimerase estender: cada ciclo dobra o alvo.", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs

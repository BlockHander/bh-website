// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Mutação e reparo", sub: "como o DNA muda e como as células o consertam",
    body: `
      <p class="lede">O DNA é copiado com pouquíssimos erros, mas não com nenhum, e é danificado todos os dias por substâncias químicas, radiação e sua própria instabilidade. Uma alteração na sequência que é transmitida é uma <b>mutação</b>.</p>
      <p>As mutações são a matéria-prima da evolução e a causa de doenças genéticas e do câncer. Este capítulo as classifica por tamanho, de uma base a conjuntos inteiros de cromossomos, mostra como os geneticistas provaram que elas surgem ao acaso e como testam substâncias químicas quanto a causá-las, e acompanha os sistemas de reparo que mantêm a taxa de erro perto de um em um bilhão.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "Um códon, quatro mutações",
  },
  {
    kicker: '6.1', title: "Mutações pontuais", sub: "uma base trocada, adicionada ou perdida",
    body: `
      <p class="lede">A figura mostra o início do mRNA da β-globina humana, ${codons(M.HBB)}, e a proteína que ele codifica. A primeira metionina é removida, de modo que o sexto aminoácido é o glutamato codificado por GAG.</p>
      <table class="data">
        <tr><th>mutação</th><th>códon 6</th><th>proteína a partir dali</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p>Uma mutação <b>silenciosa</b> (sinônima) troca um códon por outro do mesmo aminoácido, na maioria das vezes na terceira base. Uma mutação de <b>sentido trocado</b> muda o aminoácido. GAG → GUG, de glutamato para valina, é a mutação da anemia falciforme: a valina faz a hemoglobina desoxigenada se agrupar em longas fibras que curvam as hemácias em forma de foice. Uma mutação <b>sem sentido</b> cria um códon de parada e encurta a proteína. Inserir ou deletar um número de bases que não é múltiplo de três é uma <b>mudança de fase de leitura</b>: todos os códons depois dela são lidos na fase errada, em geral até aparecer um códon de parada.</p>
      <p>As substituições de bases são de dois tipos. Uma <b>transição</b> troca uma purina por outra purina (A ↔ G) ou uma pirimidina por outra pirimidina (C ↔ T). Uma <b>transversão</b> troca uma purina por uma pirimidina ou o contrário. Das ${M.SUBS.length} mudanças possíveis, ${M.N_TRANSITIONS} são transições e ${M.N_TRANSVERSIONS} transversões, mas as transições são as mais comuns nos genomas reais: os pareamentos errados que as causam se encaixam melhor na hélice.</p>
      <p>Uma mutação <b>direta</b> altera o tipo selvagem; uma mutação <b>reversa</b> (reversão) o restaura. Uma mutação <b>supressora</b> em outro ponto esconde o efeito da primeira sem desfazê-la.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "Silenciosa, de sentido trocado, sem sentido, mudança de fase de leitura",
  },
  {
    kicker: '6.2', title: "As mutações são aleatórias", sub: "o teste de flutuação",
    body: `
      <p class="lede">Bactérias expostas a um vírus logo passam a incluir células resistentes. O vírus causou a resistência, ou os mutantes resistentes já estavam lá? Em 1943, Salvador Luria e Max Delbrück responderam com um teste de variâncias.</p>
      <p>Se o vírus induzisse a resistência, toda cultura do mesmo tamanho deveria dar aproximadamente o mesmo número de colônias resistentes, variando só por acaso, de modo que a variância ficaria próxima da média. Se as mutações ocorrem ao acaso durante o crescimento, uma cultura em que uma delas surgiu cedo fica cheia de descendentes resistentes (um <b>jackpot</b>), e a maioria das culturas não tem nenhuma: a variância fica muito acima da média.</p>
      <p>A figura usa contagens hipotéticas no padrão que eles encontraram. Vinte culturas separadas, cada uma plaqueada com fago: média ${M.mean(M.CULTURES)}, variância ${Math.round(M.variance(M.CULTURES))}. Vinte amostras de uma única cultura grande: média ${M.mean(M.SAMPLES)}, variância ${M.variance(M.SAMPLES).toFixed(1)}, como esperado só pela amostragem. As mutações já existiam antes do vírus. Joshua e Esther Lederberg mostraram o mesmo em 1952 por plaqueamento em réplica: as colônias resistentes estavam nos mesmos lugares em cópias de uma placa que nunca havia encontrado a seleção.</p>
      <p>As culturas também fornecem a <b>taxa de mutação</b>. As mutações surgem ao acaso, então o número por cultura segue uma distribuição de Poisson, e a proporção de culturas sem nenhuma é P₀ = e<sup>−m</sup>. Aqui P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}, então m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} mutações por cultura. Dividida pelas ${sci(M.FLUCT.cells)} células a que cada cultura chegou, a taxa é de cerca de ${sci(M.MU)} por divisão celular.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "Jackpots contra ruído de amostragem",
  },
  {
    kicker: '6.3', title: "Mutágenos", sub: "e o teste de Ames",
    body: `
      <p class="lede">As mutações que surgem sem causa externa são <b>espontâneas</b>: erros de replicação, formas raras das bases e danos como a perda de uma base ou a desaminação de C em U. Um <b>mutágeno</b> aumenta a taxa.</p>
      <table class="data">
        <tr><th>tipo</th><th>exemplo</th><th>o que faz</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>A maioria dos carcinógenos é mutagênica, então Bruce Ames criou um teste rápido com base nisso. Linhagens de <i>Salmonella</i> com uma mutação em um gene <i>his</i> não conseguem produzir histidina e não crescem sem ela. Plaqueadas em um meio com apenas um traço de histidina, formam colônia somente se uma célula sofrer mutação reversa para <i>his</i><sup>+</sup>. Algumas linhagens revertem por substituição de base, outras por mudança de fase de leitura, de modo que o teste mostra de que tipo é a mutação que uma substância causa.</p>
      <p>Muitas substâncias só se tornam mutagênicas depois de processadas por enzimas do fígado, por isso se acrescenta um extrato de fígado de rato (S9). Nas placas hipotéticas da figura, o controle tem ${M.AMES.control} colônias revertentes e a substância testada tem ${M.AMES.test}, ${M.FOLD.toFixed(2)} vezes mais. Uma regra comum considera positivo o resultado a partir de ${M.AMES.rule} vezes o controle, crescendo com a dose.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "Revertentes: controle e teste",
  },
  {
    kicker: '6.4', title: "Reparo do DNA", sub: "revisão, reparo de pareamentos errados, excisão",
    body: `
      <p class="lede">A polimerase escolhe a base certa na maior parte das vezes; vários sistemas posteriores corrigem a maior parte do que ela deixa passar.</p>
      <table class="data">
        <tr><th>etapa</th><th>erros por base</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>cerca de 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>Revisão:</b> a exonuclease 3′→5′ da polimerase remove uma base errada recém-adicionada. O <b>reparo de pareamentos errados</b> corrige os pareamentos incorretos que sobram após a replicação. Em <i>E. coli</i>, a MutS encontra o pareamento errado e a fita nova é reconhecida porque ainda não está metilada nos sítios GATC, de modo que a base da fita antiga é mantida.</p>
      <p>A <b>reversão direta</b> desfaz o dano no próprio lugar: a fotoliase desfaz dímeros de timina usando luz, e uma metiltransferase retira o grupo alquila da O⁶-metilguanina. O <b>reparo por excisão de bases</b> começa com uma glicosilase que remove uma base danificada, como a uracila. O <b>reparo por excisão de nucleotídeos</b>, mostrado na figura, trata danos volumosos que distorcem a hélice, como o <b>dímero de timina</b> que a luz UV produz. Em <i>E. coli</i>, as proteínas UvrABC cortam a fita danificada dos dois lados, a ${M.NER.cut[1] - M.NER.cut[0]} nucleotídeos de distância; uma helicase remove o trecho, a DNA polimerase I preenche a lacuna usando a outra fita e a ligase a sela. Os humanos excisam de 24 a 32 nucleotídeos, com outras proteínas; pessoas que não têm uma delas têm <b>xeroderma pigmentoso</b>, com sensibilidade extrema à luz solar e câncer de pele.</p>
      <p>As quebras nas duas fitas são unidas pela <b>junção de extremidades não homólogas</b>, que pode perder algumas bases, ou pela <b>recombinação homóloga</b>, que copia a cromátide-irmã. Falhas herdadas no reparo de pareamentos errados causam a síndrome de Lynch; na recombinação (BRCA1, BRCA2), câncer de mama e de ovário.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "Reparo por excisão de nucleotídeos",
  },
  {
    kicker: '6.5', title: "Rearranjos cromossômicos", sub: "deleções, duplicações, inversões, translocações",
    body: `
      <p class="lede">As mutações maiores mudam a estrutura de um cromossomo. A figura nomeia seus segmentos de A a G, com o centrômero entre D e E.</p>
      <table class="data">
        <tr><th>rearranjo</th><th>nova ordem</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p>Uma <b>deleção</b> perde um segmento; uma deleção grande costuma ser prejudicial mesmo em heterozigoto, pois a dose de uma única cópia não basta para alguns genes. A síndrome do miado do gato (cri-du-chat) é uma deleção no braço curto do cromossomo 5. Uma <b>duplicação</b> repete um segmento. Genes duplicados ficam livres para mudar, e famílias de genes como as das globinas surgiram assim.</p>
      <p>Uma <b>inversão</b> vira um segmento do avesso (em negrito na tabela). Uma inversão <b>paracêntrica</b> fica dentro de um braço; uma <b>pericêntrica</b> inclui o centrômero e pode mudar o comprimento dos braços. As inversões não perdem nada, mas em um heterozigoto um crossing-over dentro da alça origina gametas com pedaços faltando ou sobrando, de modo que os descendentes recombinantes se perdem e os genes da inversão são herdados juntos.</p>
      <p>Uma <b>translocação</b> move um segmento para outro cromossomo. Em uma translocação recíproca, dois cromossomos trocam extremidades. O cromossomo Filadélfia, uma troca entre o 9 e o 22, funde <i>BCR</i> a <i>ABL</i> e causa leucemia mieloide crônica. Uma translocação robertsoniana funde dois cromossomos acrocêntricos pelos centrômeros; ela é a causa de uma pequena porcentagem dos casos de síndrome de Down.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "Cinco arranjos de um cromossomo",
  },
  {
    kicker: '6.6', title: "Aneuploidia e poliploidia", sub: "alterações no número de cromossomos",
    body: `
      <p class="lede">O organismo da figura tem ${M.PLOIDY.n} tipos de cromossomo. Um diploide normal tem dois de cada, 2<i>n</i> = ${M.count(0)}.</p>
      <table class="data">
        <tr><th>cariótipo</th><th>cromossomos</th><th>número</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p>A <b>aneuploidia</b> é o ganho ou a perda de cromossomos isolados, em geral por <b>não disjunção</b>, quando homólogos ou cromátides-irmãs não se separam na meiose. Em humanos, a maioria é letal antes do nascimento. A síndrome de Down é a trissomia do 21 (${M.HUMAN.trisomy21} cromossomos), e seu risco aumenta bastante com a idade da mãe. A síndrome de Turner é 45,X (${M.HUMAN.turner}), a única monossomia humana viável. A síndrome de Klinefelter é 47,XXY (${M.HUMAN.klinefelter}). Cromossomos X a mais ou a menos são mais bem tolerados que autossomos, porque todos os X menos um são inativados.</p>
      <p>A <b>poliploidia</b> acrescenta conjuntos inteiros. É rara em animais, mas comum em plantas: um <b>autopoliploide</b> duplica os próprios conjuntos; um <b>alopoliploide</b> combina os conjuntos de duas espécies. O trigo comum é um alo-hexaploide de três espécies ancestrais, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}. Os triploides em geral são estéreis, porque três conjuntos não podem ser repartidos igualmente na meiose: por isso a banana comum (3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}) e as melancias sem sementes não têm sementes.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "Euploide, aneuploide, poliploide",
  },
];

export const PLATES = {
  mrnaMut: { text: "Os nove primeiros códons do mRNA da β-globina. As bases alteradas estão desenhadas mais grossas.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["códon 6", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "Os aminoácidos que o mRNA codifica, uma conta para cada um; em vermelho onde a mutação mudou um.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "Colônias resistentes de 20 culturas separadas (hipotético): na maioria nenhuma, alguns jackpots.", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["culturas sem nenhuma", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "Colônias resistentes de 20 amostras de uma única cultura (hipotético): só ruído de amostragem.", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "A placa-controle: Salmonella his⁻ sem substância adicionada. Cada colônia é uma revertente espontânea.", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "A placa com a substância testada e o extrato de fígado.", facts: () => [['colonies', `${M.AMES.test}`], ["vezes o controle", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "O DNA sendo reparado: a fita danificada em cima, o molde intacto embaixo.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "Duas timinas adjacentes unidas pela luz UV em um dímero de ciclobutano. Ele curva a hélice e bloqueia a replicação.", facts: () => [["produzida por", "luz ultravioleta"]] },
  excised: { text: "O trecho cortado em volta do dímero e removido por uma helicase.", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} nucleotídeos (E. coli)`]] },
  patch: { text: "DNA novo (vermelho) feito pela DNA polimerase I a partir da fita intacta e depois selado pela ligase.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "Os segmentos do cromossomo, de A a G, com o centrômero (tinta) entre D e E.", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "Os segmentos que o rearranjo alterou: duplicados, virados do avesso ou ao lado de uma lacuna.", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["inclui o centrômero", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "Os cromossomos da célula, organizados por tipo: três tipos e quantas cópias de cada.", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "O cromossomo extra de uma trissomia: três cópias do cromossomo 2, por não disjunção.", facts: () => [["exemplo humano", `trissomia do 21, ${M.HUMAN.trisomy21} cromossomos`]] },
};

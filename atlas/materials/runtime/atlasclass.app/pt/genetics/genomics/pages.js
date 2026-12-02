// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Genomas e biotecnologia", sub: "lendo, copiando e editando o DNA",
    body: `
      <p class="lede">Em 1970, ninguém conseguia ler um gene. Hoje, um genoma humano pode ser sequenciado em cerca de um dia, e uma única base dele pode ser alterada de propósito.</p>
      <p>Este capítulo acompanha as ferramentas na ordem em que surgiram: enzimas que cortam o DNA em sequências escolhidas, a PCR para copiá-lo, os géis para separá-lo, o sequenciamento para lê-lo, genomas inteiros e o CRISPR para editá-lo. Cada uma se apoia nas moléculas dos capítulos anteriores: o pareamento de bases, as polimerases e uma defesa bacteriana contra vírus.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "A EcoRI corta GAATTC",
  },
  {
    kicker: '8.1', title: "Enzimas de restrição e clonagem", sub: "cortando e colando DNA",
    body: `
      <p class="lede">As bactérias se defendem dos vírus com <b>enzimas de restrição</b>, que cortam o DNA em sequências curtas e específicas. Elas protegem o próprio DNA metilando esses sítios.</p>
      <p>A EcoRI, de <i>E. coli</i>, corta em ${M.ECORI.site}. O sítio é um <b>palíndromo</b>: lidas de 5′→3′, as duas fitas dizem a mesma coisa, então a enzima (um dímero, uma metade para cada fita) corta as duas entre G e A. Os cortes são deslocados, deixando cada extremidade com uma ponta simples de fita 5′ ${M.OVERHANG}. Essas <b>extremidades coesivas</b> pareiam com qualquer outra extremidade de EcoRI, e a DNA ligase as sela. Em uma sequência aleatória, um sítio de 6 bases aparece cerca de uma vez a cada 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} pb; um sítio de 4 bases, a cada 256.</p>
      <p>Essa é a base do <b>DNA recombinante</b> (Stanley Cohen e Herbert Boyer, 1973). Corta-se um gene e um vetor <b>plasmídeo</b> com a mesma enzima, mistura-se e liga-se, e coloca-se o plasmídeo em bactérias (<b>transformação</b>). Um vetor carrega uma origem de replicação, um gene de resistência a antibiótico para selecionar as células que o captaram e um conjunto de sítios de corte. Em muitos vetores, os sítios ficam dentro de <i>lacZ</i>α: um plasmídeo com inserto deixa de produzir β-galactosidase, de modo que sua colônia permanece branca no X-gal, enquanto as colônias sem inserto ficam azuis.</p>
      <p>Um gene de eucarioto geralmente é clonado como <b>cDNA</b>, copiado de seu mRNA pela transcriptase reversa, de modo que não tem íntrons e as bactérias podem expressá-lo. A insulina humana produzida em <i>E. coli</i> foi aprovada em 1982.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "Extremidades coesivas",
  },
  {
    kicker: '8.2', title: "PCR", sub: "a reação em cadeia da polimerase",
    body: `
      <p class="lede">Kary Mullis concebeu a PCR em 1983 (Prêmio Nobel, 1993). Ela copia um trecho de DNA, escolhido por dois primers curtos, várias e várias vezes em um tubo.</p>
      <table class="data">
        <tr><th>etapa</th><th>cerca de</th><th>o que acontece</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>as fitas se separam</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>um primer pareia com cada fita, em cada ponta do alvo</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>a DNA polimerase estende cada primer</td></tr>
      </table>
      <p>Cada ciclo duplica o alvo: após n ciclos há 2<sup>n</sup> cópias, e 30 ciclos transformam uma molécula em 2<sup>30</sup> = ${n0(M.COPIES_30)}, cerca de um bilhão, em uma ou duas horas. A polimerase precisa sobreviver ao aquecimento, então a PCR usa a <b>Taq polimerase</b> de <i>Thermus aquaticus</i>, uma bactéria de fontes termais. (A temperatura de anelamento depende dos primers.)</p>
      <p>A PCR é usada em diagnóstico, em perícia forense (copiando DNA de um traço de sangue) e em clonagem. A <b>PCR quantitativa</b> mede quanto alvo uma amostra continha a partir do ciclo em que o produto aparece; a <b>RT-PCR</b> primeiro copia o RNA em DNA, como nos testes para vírus de RNA.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "Duplicando a cada ciclo",
  },
  {
    kicker: '8.3', title: "Eletroforese em gel", sub: "separando o DNA por tamanho",
    body: `
      <p class="lede">O DNA tem carga negativa ao longo de seu esqueleto de fosfato, então, em um campo elétrico, move-se em direção ao eletrodo positivo. Empurrados por um gel de agarose, os pedaços curtos passam mais rápido que os longos.</p>
      <p>A distância percorrida por um fragmento diminui aproximadamente com o logaritmo de seu comprimento, então um <b>marcador de peso molecular</b> de tamanhos conhecidos em uma canaleta dá os tamanhos das demais. As bandas são vistas com um corante que se liga ao DNA e brilha sob luz UV ou azul.</p>
      <p>Na figura, um fragmento hipotético de ${n0(M.INSERT.length)} pb tem sítios EcoRI a ${M.INSERT.sites.map(n0).join(' and ')} pb de uma das extremidades. Sem cortar, ele corre como uma banda; cortado, como três: ${M.FRAGMENTS.join(', ')} pb, somando de volta ${n0(M.INSERT.length)}. Mapear onde as enzimas cortam é fazer um <b>mapa de restrição</b>.</p>
      <p>Um <b>Southern blot</b> (Edwin Southern, 1975) transfere o DNA do gel para uma membrana e encontra uma sequência entre elas com uma sonda marcada que pareia com ela; o mesmo feito com RNA é um Northern blot, e com proteínas e anticorpos, um Western blot. A <b>impressão digital de DNA</b> compara os comprimentos de sequências repetidas que variam de pessoa para pessoa; os laboratórios forenses hoje amplificam repetições curtas em tandem por PCR.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "Um marcador, um fragmento, uma digestão",
  },
  {
    kicker: '8.4', title: "Sequenciamento de DNA", sub: "de Sanger ao genoma humano",
    body: `
      <p class="lede">O método de Frederick Sanger, de 1977, produz cópias de um molde que param em cada posição e depois as separa por comprimento.</p>
      <p>A reação tem um primer, DNA polimerase, os quatro nucleotídeos normais e um pouco de cada <b>didesoxinucleotídeo</b> (ddNTP). Um ddNTP não tem a OH 3′ à qual o próximo nucleotídeo precisa se ligar, então, onde quer que um seja adicionado, a cadeia termina. Cada cadeia termina em um ddNTP da base que o molde pedia naquele ponto, e com cadeias suficientes todos os comprimentos são produzidos.</p>
      <p>Cada ddNTP carrega seu próprio corante fluorescente. Um capilar separa as cadeias por comprimento, das mais curtas às mais longas, e um detector lê o corante de cada uma: as cores, em ordem, são a sequência, 5′→3′. Na figura, as cadeias leem ${M.READ}. Uma corrida lê cerca de 700 a 1,000 bases.</p>
      <p>O Projeto Genoma Humano usou o sequenciamento de Sanger e foi declarado concluído em 2003, com cerca de 8% ainda faltando; a primeira sequência sem lacunas veio em 2022. Os métodos de <b>nova geração</b> leem centenas de milhões de fragmentos curtos ao mesmo tempo, e os métodos de <b>leitura longa</b> (moléculas únicas, dezenas de milhares de bases) cobrem as repetições; as leituras sobrepostas são montadas por computador.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "Todos os comprimentos, separados",
  },
  {
    kicker: '8.5', title: "Genomas", sub: "o que as sequências mostram",
    body: `
      <p class="lede">Os genomas sequenciados vão de menos de 200,000 bp em algumas bactérias simbiontes a mais de 100 bilhões em algumas plantas. O tamanho diz pouco sobre a complexidade.</p>
      <table class="data">
        <tr><th>organismo</th><th>genoma</th><th>genes codificadores de proteínas</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>cerca de ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>Um nematódeo tem quase tantos genes quanto uma pessoa, e uma planta de mostarda tem mais. O fato de o tamanho do genoma não acompanhar a complexidade é o <b>paradoxo do valor C</b>: a maior parte da diferença é DNA não codificante. Só cerca de ${Math.round(M.HUMAN.coding * 1000) / 10}% do genoma humano codifica proteínas; quase metade descende de <b>elementos transponíveis</b>. O restante inclui íntrons, regiões reguladoras, genes de RNAs e repetições nos centrômeros e telômeros.</p>
      <p>Comparar genomas mostra quais sequências a evolução conservou e, portanto, quais importam. Os genomas de duas pessoas diferem em cerca de 1 base a cada ${n0(M.HUMAN.snpEvery)}, na maioria <b>polimorfismos de nucleotídeo único</b> (SNPs). Um <b>estudo de associação genômica ampla</b> (GWAS) testa centenas de milhares de SNPs em busca dos mais comuns em pessoas com uma característica ou doença; para características quantitativas, como a altura, encontra milhares, cada um de efeito pequeno (7.7). A <b>transcriptômica</b> e a <b>proteômica</b> examinam todos os RNAs e proteínas de uma célula.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "Tamanho versus genes",
  },
  {
    kicker: '8.6', title: "CRISPR e edição de genomas", sub: "um sistema imunológico bacteriano, reaproveitado",
    body: `
      <p class="lede">As bactérias guardam trechos de DNA viral entre repetições do seu genoma (CRISPR). As cópias de RNA desses trechos guiam uma nuclease, a Cas9, para cortar o vírus correspondente quando ele volta.</p>
      <p>Em 2012, Jennifer Doudna e Emmanuelle Charpentier mostraram que a Cas9 pode ser programada com um único <b>RNA guia</b> para cortar qualquer DNA escolhido (Prêmio Nobel de Química, 2020). As ${M.CRISPR.guide} bases do guia pareiam com o alvo; o corte também exige uma sequência <b>PAM</b>, NGG, logo após o alvo, na fita com a qual o guia não pareia. A Cas9 corta as duas fitas ${M.CRISPR.cutFromPam} bp antes da PAM, deixando extremidades cegas.</p>
      <p>Depois, a célula repara a quebra (6.4). A <b>junção de extremidades não homólogas</b> muitas vezes acrescenta ou remove algumas bases; em uma sequência codificadora, isso costuma deslocar a fase de leitura e inativar o gene, como na figura. Se for fornecido um molde de reparo com a alteração desejada, o <b>reparo dirigido por homologia</b> pode copiá-la. Variantes mais novas mudam uma única base sem cortar as duas fitas (edição de bases).</p>
      <p>Os usos vão da inativação de genes em organismos de pesquisa até lavouras e medicina. A primeira terapia com CRISPR aprovada (2023) trata a anemia falciforme (6.1) não corrigindo a mutação, mas interrompendo um intensificador do gene <i>BCL11A</i> em células-tronco do sangue, o que reativa a hemoglobina fetal. Editar embriões, cujas alterações seriam herdadas, levanta questões éticas ainda sem solução.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "Localizar, cortar, reparar",
  },
];

export const PLATES = {
  leftEnd: { text: "O fragmento da esquerda depois do corte da EcoRI. A fita inferior continua além da superior: uma extremidade protuberante de fita simples.", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "O fragmento da direita. A fita superior começa com a extremidade protuberante, que pode parear com qualquer outra extremidade de EcoRI.", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["esperado a cada", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI, um dímero: liga-se ao palíndromo e corta cada fita entre G e A.", facts: () => [['site', `${M.ECORI.site}, corte G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "A molécula da qual a PCR partiu (azul). Ela permanece no tubo, copiada a cada ciclo.", facts: () => [["cópias após 30 ciclos", n0(M.COPIES_30)]] },
  copies: { text: "Cópias: cada uma tem uma fita mais antiga (tinta) e uma feita em um ciclo posterior (vermelho).", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "Uma escada de fragmentos de tamanho conhecido, para ler os demais.", facts: () => [["tamanhos, bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "O fragmento sem cortar: uma banda.", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "O fragmento cortado com EcoRI: três bandas, a menor mais distante.", facts: () => [["fragmentos, bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "O iniciador (primer) a partir do qual toda cadeia começa.", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "Cadeias de todos os comprimentos, cada uma terminando em uma base didesoxi marcada com corante. Em ordem, suas últimas bases soletram a sequência.", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "Tamanhos de genomas em uma escala em que cada linha vale dez vezes a anterior.", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "Genes codificadores de proteínas, aproximadamente. O tamanho e o número de genes não se correspondem.", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "O DNA a editar: o alvo de 20 bp que corresponde ao guia, depois a PAM.", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "As 20 bases do RNA guia, pareando com a fita-alvo.", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "A Cas9 segurando o guia. Ela precisa da PAM para se ligar e então corta as duas fitas.", facts: () => [['PAM', 'NGG'], ['cut', `${M.CRISPR.cutFromPam} bp antes da PAM, extremidade cega`]] },
  indel: { text: "Um par de bases a mais, acrescentado quando as extremidades foram unidas: em um gene, uma mudança de fase de leitura.", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};

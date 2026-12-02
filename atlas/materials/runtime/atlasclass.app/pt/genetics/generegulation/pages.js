// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Regulação gênica", sub: "ligando e desligando genes",
    body: `
      <p class="lede">Todas as células do seu corpo têm os mesmos genes. Uma célula do fígado e um neurônio diferem porque usam genes diferentes, e uma bactéria sobrevive ligando genes quando precisa deles e desligando-os quando não precisa.</p>
      <p>A maior parte da regulação age sobre a transcrição: proteínas ligadas perto de um gene decidem se a RNA polimerase começa ali. Este capítulo começa com o sistema em que isso foi desvendado pela primeira vez, o operon <i>lac</i> de <i>E. coli</i>, depois passa à atenuação, aos enhancers eucarióticos e às marcas epigenéticas que uma célula transmite a seus descendentes.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "O operon lac",
  },
  {
    kicker: '5.1', title: "O operon lac", sub: "controle negativo por um repressor",
    body: `
      <p class="lede">A <i>E. coli</i> produz as enzimas para usar a lactose só quando há lactose. François Jacob e Jacques Monod explicaram como, em 1961.</p>
      <p>Três genes, <i>lacZ</i> (β-galactosidase, que quebra a lactose), <i>lacY</i> (permease, que a traz para dentro) e <i>lacA</i> (transacetilase), ficam lado a lado e são transcritos juntos, a partir de um promotor, em um único mRNA. Genes sob um mesmo controle assim formam um <b>operon</b>.</p>
      <p>Ao lado deles, <i>lacI</i> produz o <b>repressor Lac</b> o tempo todo. O repressor se liga ao <b>operador</b>, uma sequência que se sobrepõe ao promotor, e bloqueia a RNA polimerase. O operon está desligado.</p>
      <p>Quando a lactose entra, um pouco é convertido em <b>alolactose</b>, o <b>indutor</b>. Ele se liga ao repressor e muda sua forma, de modo que ele solta o operador. A RNA polimerase transcreve <i>lacZYA</i>. Quando a lactose acaba, o repressor se liga de novo.</p>
      <table class="data">
        <tr><th>gene ou sítio</th><th>o que é</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>Este é o controle <b>negativo</b>: o regulador desliga a transcrição, e o indutor desliga o regulador. No laboratório, costuma-se usar o IPTG, que induz o operon sem ser degradado.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "A lactose retira o repressor",
  },
  {
    kicker: '5.2', title: "Mutantes e diploides parciais", sub: "cis e trans",
    body: `
      <p class="lede">Jacob e Monod desvendaram as partes colocando uma segunda cópia da região <i>lac</i> em uma célula, em um plasmídeo F′, formando um diploide parcial, e perguntando qual mutação é dominante.</p>
      <p>Um produto que se difunde, como uma proteína, pode agir sobre qualquer das cópias: age em <b>trans</b>. Um sítio de DNA só age sobre os genes da própria molécula: em <b>cis</b>.</p>
      <table class="data">
        <tr><th>genótipo</th><th>β-gal, sem indutor</th><th>com indutor</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> não produz repressor, então o operon fica sempre ligado, <b>constitutivo</b>. Com <i>I</i><sup>+</sup> na outra cópia, ele volta a ser induzível: o repressor normal se difunde até lá. <i>I</i><sup>−</sup> é recessivo, e <i>lacI</i> age em trans.</p>
      <p><b><i>O</i><sup>c</sup></b> não consegue ligar o repressor, então seu próprio operon fica sempre ligado. Na figura, o cromossomo carrega <i>O</i><sup>c</sup> com um <i>Z</i> defeituoso, e o F′ um operon normal: sem indutor, nenhuma β-galactosidase é produzida. <i>O</i><sup>c</sup> libera apenas os genes ao lado dele. O operador age em cis, como um sítio no DNA deve agir.</p>
      <p><b><i>I</i><sup>s</sup></b> produz um repressor que não consegue ligar o indutor, então nunca se solta: o operon nunca é induzido, mesmo com <i>I</i><sup>+</sup> presente. Uma mutação dominante, de ação em trans, que desliga um gene de vez é a marca de um repressor.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ age apenas sobre a própria cópia",
  },
  {
    kicker: '5.3', title: "Repressão catabólica", sub: "controle positivo pelo CAP",
    body: `
      <p class="lede">Diante de glicose e lactose juntas, a <i>E. coli</i> usa primeiro a glicose. O promotor <i>lac</i> é fraco e precisa de um ativador para funcionar bem.</p>
      <p>O ativador é o <b>CAP</b> (proteína ativadora do catabolismo, também chamada CRP). Ele se liga ao DNA logo a montante do promotor <i>lac</i> só quando carrega <b>AMP cíclico</b>, e ajuda a RNA polimerase a se ligar. O transporte de glicose mantém o cAMP baixo; quando a glicose acaba, o cAMP sobe.</p>
      <table class="data">
        <tr><th>glicose</th><th>lactose</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>Dois interruptores, dois sinais. O repressor responde a “há lactose?” e o CAP responde a “há algo melhor?”. O operon só fica totalmente ligado com lactose sem glicose. Este é o controle <b>positivo</b>: o regulador, quando ativo, liga a transcrição.</p>
      <p>Crescendo em uma mistura, as células mostram duas fases de crescimento, com uma pausa entre elas enquanto trocam de via: a <b>diauxia</b> de Monod (1941), a observação que deu início a todo o estudo.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "Glicose e lactose, juntas",
  },
  {
    kicker: '5.4', title: "Atenuação", sub: "o operon trp lê o próprio líder",
    body: `
      <p class="lede">O operon <i>trp</i> produz as enzimas do triptofano e deve estar desligado quando há triptofano em abundância. Um repressor faz parte disso: ele só se liga ao operador quando carrega triptofano. Charles Yanofsky encontrou um segundo controle, que atua pela tradução.</p>
      <p>Antes do primeiro gene, <i>trpE</i>, o mRNA tem um <b>líder</b> de ${M.TRP.leader} nucleotídeos com quatro regiões que podem se parear: 1 com 2, 2 com 3 ou 3 com 4. O grampo 3:4, seguido de U, é um <b>terminador</b>. A região 1 codifica um peptídeo líder de ${M.TRP.peptide.length} aminoácidos com dois triptofanos seguidos, nas posições ${M.TRP_W.join(' and ')}.</p>
      <p>Em bactérias, um ribossomo começa a traduzir o líder enquanto ele ainda está sendo produzido, logo atrás da polimerase:</p>
      <table class="data">
        <tr><th>triptofano</th><th>ribossomo</th><th>grampo</th><th>resultado</th></tr>
        <tr><td>abundante</td><td>lê a região 1 até o fim, cobre a 2</td><td>3:4</td><td>a transcrição para</td></tr>
        <tr><td>escasso</td><td>para nos códons Trp da região 1</td><td>2:3</td><td>sem terminador: <i>trpEDCBA</i> é produzido</td></tr>
      </table>
      <p>O ribossomo é o sensor: ele espera nos códons Trp só se o tRNA<sup>Trp</sup> carregado for escasso. A repressão e a atenuação juntas variam a produção do operon por várias centenas de vezes. A atenuação exige transcrição e tradução acopladas, então é um truque bacteriano.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "Qual grampo se forma",
  },
  {
    kicker: '5.5', title: "Regulação em eucariotos", sub: "enhancers e combinações",
    body: `
      <p class="lede">Os genes eucarióticos ficam, em sua maioria, desligados, a menos que sejam ativados, e seus interruptores podem estar bem longe.</p>
      <p>Os <b>enhancers</b> são sítios de DNA que ligam ativadores e aumentam a transcrição, a montante, a jusante ou dentro de um íntron, em qualquer orientação, às vezes muito longe: o enhancer do desenvolvimento dos membros do gene <i>Sonic hedgehog</i> fica a cerca de um milhão de pares de bases dele. O DNA entre os dois forma uma alça, de modo que o ativador no enhancer toca o complexo <b>Mediador</b> e a RNA polimerase II no promotor.</p>
      <p>Os ativadores têm um domínio de ligação ao DNA e um domínio de ativação, que podem ser trocados entre proteínas e ainda funcionar. Muitos recrutam enzimas que abrem a cromatina. Os repressores se ligam aos <b>silenciadores</b>. Os <b>isoladores</b> impedem que um enhancer alcance o gene errado.</p>
      <p>O controle é <b>combinatório</b>: um gene está ligado nas células que têm a combinação certa de alguns fatores, então alguns milhares de fatores de transcrição podem especificar centenas de tipos celulares.</p>
      <p>Depois da transcrição, o controle continua: quais éxons sofrem splicing (4.3), quanto tempo um mRNA dura, se ele é traduzido. Pequenos RNAs fazem boa parte disso. Um <b>microRNA</b> com cerca de 22 nucleotídeos guia um complexo proteico (RISC) até mRNAs com os quais pareia parcialmente e os reprime. Andrew Fire e Craig Mello mostraram em 1998 que o RNA de fita dupla silencia um gene correspondente (interferência por RNA), e Victor Ambros e Gary Ruvkun encontraram o primeiro microRNA, <i>lin-4</i>, em vermes em 1993.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "Um enhancer faz uma alça até o promotor",
  },
  {
    kicker: '5.6', title: "Epigenética", sub: "marcas que uma célula transmite",
    body: `
      <p class="lede">Alguns estados de um gene, ligado ou desligado, são copiados quando uma célula se divide, embora a sequência de DNA não mude. Essas marcas hereditárias são <b>epigenéticas</b>.</p>
      <p><b>Metilação do DNA:</b> grupos metila em citosinas em pares CG, geralmente silenciadores. Após a replicação, uma enzima lê os grupos metila da fita antiga e metila a fita nova para combinar, de modo que o padrão é herdado. <b>Marcas nas histonas:</b> a acetilação afrouxa a cromatina e acompanha a atividade; algumas metilações a compactam.</p>
      <p><b>Inativação do X.</b> Uma fêmea de mamífero tem dois cromossomos X, um macho tem um. Em 1961, Mary Lyon propôs que, no início do embrião, cada célula desliga um X ao acaso, e todas as suas descendentes mantêm o mesmo X desligado. O X silenciado fica condensado como um <b>corpúsculo de Barr</b>: uma célula com <i>n</i> cromossomos X tem <i>n</i> − 1. Um RNA longo não codificante, o <i>Xist</i>, reveste o X de que vem e o silencia.</p>
      <p>A figura mostra uma gata heterozigota para um gene de pelagem ligado ao X, <i>X</i><sup>O</sup> (laranja) e <i>X</i><sup>o</sup> (preto). Cada mancha é o clone de uma célula embrionária; na figura, ${Math.round(M.ORANGE_SHARE * 100)}% da pelagem ficou laranja. (Gatas tricolores de verdade também têm manchas brancas, de outro gene.) Os gatos tricolores são quase todos fêmeas; os raros machos são XXY.</p>
      <p><b>Imprinting genômico:</b> alguns genes são expressos a partir da cópia de apenas um dos genitores, definida por metilação no óvulo ou no espermatozoide. Em camundongos e humanos, o <i>Igf2</i> é expresso a partir do cromossomo paterno e o <i>H19</i> do materno. A perda da cópia paterna de uma região do cromossomo 15 causa a síndrome de Prader–Willi; a perda da cópia materna causa a síndrome de Angelman.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "Inativação aleatória do X",
  },
];

export const PLATES = {
  lacDNA: { text: "A região lac: lacI com seu próprio promotor, depois o promotor do operon, o operador e os três genes.", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "O repressor Lac, um tetrâmero. No operador, bloqueia a transcrição; com o indutor ligado, ele se solta.", facts: s => [["no operador", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "A alolactose, produzida a partir da lactose, liga-se ao repressor e muda sua forma.", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "A RNA polimerase transcrevendo lacZ, lacY e lacA em um único mRNA.", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "A região lac do cromossomo: I⁺ Oᶜ Z⁻. Seu operador não consegue ligar o repressor, então seu lacZ defeituoso é transcrito o tempo todo.", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "proteína inativa, sempre"]] },
  fprime: { text: "A região lac do plasmídeo F′: normal, portanto reprimida até que se adicione o indutor.", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "Os repressores de qualquer dos genes lacI se difundem pela célula e podem se ligar a qualquer O⁺, mas não a Oᶜ.", facts: () => [['acts', "em trans"]] },
  enzyme: { text: "O que os dois genes lacZ produzem: proteína inativa cinza a partir de Z⁻, β-galactosidase vermelha a partir de Z⁺.", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "Transcrição de lacZYA nas quatro condições: alta só com lactose e sem glicose.", facts: () => M.CONDS.map(c => [`glicose ${yes(c.glucose)}, lactose ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "Glicose (branco), lactose (cinza) e CAP–cAMP (azul), que só se liga perto do promotor quando a glicose acaba.", facts: () => [["glicose presente", "cAMP baixo"], ["glicose ausente", "cAMP alto"]] },
  leader: { text: "O líder do trp: região 1 (tinta, com os dois códons Trp), 2 (azul), 3 (vermelho) e 4 (cinza). 3:4 é o terminador; 2:3 o impede.", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "O ribossomo traduzindo o peptídeo líder logo atrás da polimerase. O ponto onde ele para decide qual grampo se forma.", facts: () => [["peptídeo líder", M.TRP.peptide], ["Trp em", M.TRP_W.join(', ')]] },
  trpPol: { text: "A RNA polimerase produzindo o líder. Um grampo 3:4 faz com que ela se solte.", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "DNA com um enhancer bem a montante do promotor. O DNA entre eles forma uma alça.", facts: () => [["do enhancer ao promotor", "pode ser ~10⁶ pb"]] },
  activator: { text: "Um ativador no enhancer. Pela alça, ele alcança o Mediador e a polimerase.", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "A RNA polimerase II, os fatores gerais de transcrição e o Mediador no promotor.", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "A pelagem: laranja onde o X ativo das células carrega o alelo laranja, preta onde carrega o alelo preto.", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["células fundadoras", `${M.XI.founders}`]] },
  nucleus: { text: "Um núcleo da pelagem: um X ativo, o outro condensado como corpúsculo de Barr.", facts: () => [["Corpúsculos de Barr, XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Genética de populações e quantitativa", sub: "genes em populações e características que variam em graus",
    body: `
      <p class="lede">Mendel acompanhava um cruzamento de cada vez. A genética de populações acompanha todas as cópias de um gene em uma população e pergunta o que faz suas frequências mudarem de uma geração para a seguinte.</p>
      <p>Quatro forças as alteram: mutação, migração, seleção natural e deriva genética. Sem elas, mostraram Hardy e Weinberg, as frequências permanecem as mesmas. Este capítulo conta alelos, testa esse equilíbrio e depois acrescenta endogamia, seleção e deriva, uma de cada vez, e termina com características como a altura, determinadas por muitos genes e pelo ambiente em conjunto.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "De genótipos a alelos",
  },
  {
    kicker: '7.1', title: "Frequências alélicas", sub: "contando as cópias",
    body: `
      <p class="lede">Uma <b>população</b>, em genética, é um grupo de indivíduos que se cruzam entre si. Seu <b>pool gênico</b> é todos os alelos que eles carregam. O grupo sanguíneo MN se presta bem à contagem: os alelos <i>M</i> e <i>N</i> são codominantes, então cada genótipo pode ser lido diretamente.</p>
      <table class="data">
        <tr><th>genótipo</th><th>pessoas</th><th>frequência genotípica</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>Nesta amostra hipotética de ${M.N_PEOPLE.toLocaleString('en-US')} pessoas há ${(2 * M.N_PEOPLE).toLocaleString('en-US')} alelos. Cada pessoa <i>MM</i> carrega dois <i>M</i>, cada pessoa <i>MN</i> carrega um:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>De modo equivalente, p é a frequência de <i>MM</i> mais a metade da de <i>MN</i>. Na figura, cada pessoa é uma barra com duas metades, uma por alelo; depois as metades são separadas por alelo. As frequências alélicas são o que passa para a geração seguinte, já que cada gameta carrega um alelo.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "Contando alelos",
  },
  {
    kicker: '7.2', title: "A lei de Hardy–Weinberg", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">Em 1908, G. H. Hardy e Wilhelm Weinberg mostraram, cada um por si, que com acasalamento ao acaso as frequências alélicas não mudam por si mesmas, e as frequências genotípicas se estabilizam em proporções fixas após uma geração.</p>
      <p>Se os gametas se encontram ao acaso, um óvulo <i>A</i> encontra um espermatozoide <i>A</i> com probabilidade p × p. Assim, os genótipos são <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i> e <b>q²</b> <i>aa</i>, e eles produzem gametas com <i>A</i> na frequência p² + pq = p de novo. Isso vale quando a população é grande, o acasalamento é ao acaso e não há mutação, migração nem seleção. Cada pressuposto violado é uma força que altera as frequências, e é isso que faz da lei uma referência.</p>
      <p>A figura traça as três proporções em função de p. Os heterozigotos são mais comuns em p = ½. Quando um alelo é raro, quase todas as suas cópias estão em heterozigotos. A fibrose cística afeta cerca de 1 em ${M.CF.births.toLocaleString('en-US')} nascimentos em pessoas de ascendência do norte da Europa, então q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}, e os portadores são 2pq = ${pct(M.CF_CARRIER)}, cerca de 1 em ${Math.round(1 / M.CF_CARRIER)}: cerca de ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} vezes mais portadores que afetados.</p>
      <p><b>Genes ligados ao X.</b> Os homens têm um só X, então a proporção de homens afetados é o próprio q. O daltonismo para vermelho e verde afeta cerca de ${pct(M.XL.q, 0)} dos homens de ascendência europeia; as mulheres precisam de duas cópias, então cerca de q² = ${pct(M.XL.q ** 2, 2)} são afetadas.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "Frequências genotípicas em função de p",
  },
  {
    kicker: '7.3', title: "Testando Hardy–Weinberg", sub: "o teste de χ², um grau de liberdade",
    body: `
      <p class="lede">Uma amostra se ajusta às proporções de Hardy–Weinberg? Estime p a partir da amostra, calcule as contagens esperadas e compare-as com o χ².</p>
      <table class="data">
        <tr><th>genótipo</th><th>observado</th><th>esperado</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. Há três classes, mas os graus de liberdade são 3 − 1 − 1 = ${M.DF}: um se perde porque as contagens devem somar N, e mais um porque p foi estimado a partir dos mesmos dados. O valor crítico de 5% para 1 df é ${M.CRIT}, então a amostra se ajusta.</p>
      <p>Um ajuste ruim aponta para um pressuposto violado. Heterozigotos de menos sugerem endogamia ou uma amostra que mistura populações com frequências diferentes (o <b>efeito Wahlund</b>). Poucos indivíduos de um dos homozigotos podem significar seleção contra ele antes de a amostra ser coletada.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "Observado e esperado",
  },
  {
    kicker: '7.4', title: "Endogamia", sub: "cruzamento entre parentes",
    body: `
      <p class="lede">Parentes compartilham alelos herdados de ancestrais comuns, então seus filhos são homozigotos com mais frequência. O <b>coeficiente de endogamia</b> F é a probabilidade de os dois alelos de um indivíduo em um loco serem idênticos por descendência, cópias de um mesmo alelo ancestral.</p>
      <p>Para achar F, percorra cada laço de um genitor até um ancestral comum e de volta ao outro genitor. Se há n pessoas no laço (sem contar o filho), a chance de um alelo passar por todo o percurso é (½)<sup>n</sup>. Para primos em primeiro grau, cada laço tem ${M.LOOP} pessoas e há dois avós:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(Se o ancestral comum for ele próprio endógamo, cada termo é multiplicado por 1 + F<sub>A</sub>.) A endogamia desloca genótipos de heterozigotos para homozigotos sem alterar as frequências alélicas:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>Para um alelo recessivo com q = ${M.INB.q}, o filho de um casal ao acaso é <i>aa</i> com probabilidade ${M.pAA(M.INB.q, 0).toFixed(4)}; o filho de primos em primeiro grau, ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}, cerca de ${M.INB_RATIO.toFixed(1)} vezes mais frequentemente. Quanto mais raro o alelo, maior a razão, e é por isso que distúrbios recessivos raros aparecem de modo desproporcional entre filhos de parentes. A perda de aptidão que se segue é a <b>depressão endogâmica</b>. A autofecundação reduz à metade os heterozigotos a cada geração.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "Dois laços, F = 1/16",
  },
  {
    kicker: '7.5', title: "Seleção natural", sub: "aptidão e a variação de q",
    body: `
      <p class="lede">A <b>aptidão</b> w de um genótipo é sua contribuição relativa para a geração seguinte. Se <i>AA</i>, <i>Aa</i> e <i>aa</i> têm aptidões w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>, uma geração de seleção dá</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>Um letal recessivo</b> (w<sub>aa</sub> = 0) cai como q<sub>t</sub> = q₀/(1 + tq₀). A partir de ${M.LETHAL.q0} ele chega a ${M.qLethal(10).toFixed(3)} após 10 gerações, mas reduzir q à metade leva 1/q gerações, de modo que um alelo raro se esconde nos heterozigotos e declina muito devagar. Um letal dominante, ao contrário, desaparece em uma geração. Alelos prejudiciais raros persistem em um equilíbrio entre nova mutação e seleção, cerca de q̂ = √(μ/s) para um recessivo: ${M.Q_MUTSEL} para μ = 10<sup>−6</sup> e um letal.</p>
      <p>A <b>vantagem do heterozigoto</b> (sobredominância) mantém os dois alelos. Com aptidões 1 − s, 1, 1 − t, q se estabiliza em q̂ = s/(s + t); na figura, s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}. O caso clássico é a anemia falciforme: em regiões com malária, os portadores <i>Hb<sup>A</sup>Hb<sup>S</sup></i> são protegidos contra a malária grave, enquanto as pessoas <i>Hb<sup>S</sup>Hb<sup>S</sup></i> têm anemia falciforme, e o alelo <i>Hb<sup>S</sup></i> continua comum.</p>
      <p>A <b>migração</b> (fluxo gênico) mistura populações: se uma fração m de cada geração vem de uma população com frequência Q, q′ = (1 − m)q + mQ, e a diferença diminui por um fator de 1 − m a cada geração.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "Dois tipos de seleção",
  },
  {
    kicker: '7.6', title: "Deriva genética", sub: "o acaso em populações pequenas",
    body: `
      <p class="lede">Os alelos de cada geração são uma amostra dos da anterior. Em uma população pequena, a amostra pode se afastar muito, então as frequências variam ao acaso: é a <b>deriva genética</b>.</p>
      <p>A figura executa ${M.DRIFT.pops} populações de ${M.DRIFT.N} indivíduos (${2 * M.DRIFT.N} alelos cada), todas começando em p = ${M.DRIFT.p0}, por ${M.DRIFT.gens} gerações. Cada uma deriva até o alelo ser <b>fixado</b> (p = 1) ou <b>perdido</b> (p = 0), e depois disso nada mais muda. No fim, ${M.FIXED} estão fixadas, ${M.LOST} perdidas e ${M.DRIFT.pops - M.FIXED - M.LOST} ainda segregando. As populações divergem entre si, cada uma perde variação, e ainda assim a média entre elas fica perto de ${M.DRIFT.p0}: a chance de um alelo ser fixado no fim é a sua frequência atual. Uma nova mutação neutra começa em 1/(2N), então quase sempre é perdida; a rara que é fixada leva cerca de 4N gerações.</p>
      <p>O que importa é o <b>tamanho efetivo da população</b> N<sub>e</sub>, em geral menor que o número de indivíduos. Com números desiguais de machos e fêmeas reprodutores, N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>): ${M.NE_EX.m} machos e ${M.NE_EX.f} fêmeas dão N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}, e não ${M.NE_EX.m + M.NE_EX.f}.</p>
      <p>O <b>efeito do fundador</b> é a deriva quando poucas pessoas iniciam uma nova população: a síndrome de Ellis–van Creveld, uma forma recessiva rara de nanismo, é muito mais comum entre os amish da Antiga Ordem do condado de Lancaster, descendentes de um pequeno grupo de fundadores. Um <b>gargalo populacional</b> é uma queda brusca no número de indivíduos: os elefantes-marinhos-do-norte foram caçados até restarem talvez 20 animais na década de 1890, e a grande população de hoje tem pouquíssima variação genética.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "Dez populações à deriva",
  },
  {
    kicker: '7.7', title: "Características quantitativas", sub: "muitos genes, herdabilidade e resposta à seleção",
    body: `
      <p class="lede">A altura, a produtividade e a pressão arterial variam de modo contínuo. São características <b>quantitativas</b> (poligênicas): muitos genes, cada um com efeito pequeno, mais o ambiente.</p>
      <p>Em 1909, Herman Nilsson-Ehle cruzou trigo vermelho e branco. A cor dos grãos seguiu três genes com alelos aditivos: n desses genes dão ${M.classes(3)} = 2n + 1 classes de cor na F₂, e cada extremo é (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}. Com mais genes e algum ruído ambiental, as classes se esbatem em uma curva em sino.</p>
      <p>A variância da característica se divide em V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>, e V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> (aditiva, de dominância, de interação). A <b>herdabilidade em sentido amplo</b> é H² = V<sub>G</sub>/V<sub>P</sub>; a <b>em sentido restrito</b>, h² = V<sub>A</sub>/V<sub>P</sub>, é a parte que faz os descendentes se parecerem com os pais. Ela é estimada pela semelhança entre parentes, por exemplo gêmeos: h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>). A herdabilidade pertence a uma população em um ambiente. Ela não diz nada sobre por que dois grupos diferem.</p>
      <p>Os melhoristas preveem a <b>resposta à seleção</b> com</p>
      <p class="eq">R = h²S</p>
      <p>em que S, o diferencial de seleção, é quanto a média dos genitores escolhidos fica acima da média da população. Na figura (hipotética), a população tem média ${M.QT.mean}, os ${Math.round(M.SHARE * 100)}% melhores são cruzados, com média ${M.QT.sel}, então S = ${M.S_DIFF}; com h² = ${M.QT.h2}, os descendentes têm em média ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}. Os genes por trás dessas características são encontrados como <b>QTLs</b> (locos de características quantitativas) por mapeamento e, em humanos, por estudos de associação genômica ampla (8.5).</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "As pessoas da amostra, como barras com tamanho proporcional à contagem: MM, MN e NN. As duas metades de cada barra são os dois alelos.", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "Os mesmos alelos separados: M (vermelho) e N (azul).", facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} de ${2 * M.N_PEOPLE}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "Os homozigotos no equilíbrio de Hardy–Weinberg: p² e q².", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "Os heterozigotos, 2pq: máximo, ½, quando p = ½.", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "As contagens de genótipos na amostra.", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "As contagens que Hardy–Weinberg prevê a partir do p da própria amostra.", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: "Um casamento entre primos em primeiro grau: os pais dos primos são irmão e irmã.", facts: () => [["F do filho deles", '1/16']] },
  loopA: { text: "Um caminho de primo a primo pelo avô: cinco pessoas, então (½)⁵.", facts: () => [["pessoas no laço", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "O segundo caminho, pela avó: outro (½)⁵.", facts: () => [["pessoas no laço", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "Um alelo letal recessivo: aa nunca se reproduz, mas os portadores o escondem.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "Um alelo mantido pela vantagem do heterozigoto, subindo de raro até seu ponto de equilíbrio.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "Cada linha é a frequência alélica de uma população: vermelha se termina fixada, azul se perdida, cinza se ainda segrega.", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["ainda segregando", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "A média das dez populações, que a deriva não desloca em média.", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "A característica na população: uma curva em sino.", facts: () => [['mean', `${M.QT.mean}`], ["desvio padrão", `${M.QT.sd}`]] },
  selected: { text: "Os genitores escolhidos para reprodução: todos acima do ponto de corte.", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["sua média", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "Seus descendentes: deslocados apenas h² da vantagem dos genitores.", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};

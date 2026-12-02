// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Elementos de transição", sub: "subníveis, complexos e cor",
    body: `
      <p class="lede">Os elementos de transição são os metais do bloco d cujos átomos ou íons têm um subnível d parcialmente preenchido. Essa única característica explica por que eles têm vários estados de oxidação, formam íons complexos, originam compostos coloridos e costumam ser magnéticos.</p>
      <p>Na figura, um íon cobre(II) reúne seis moléculas de água, cada uma doando um par de elétrons a ele. Depois, quatro íons cloreto tomam o lugar delas e, em seguida, um íon prata segura duas moléculas de amônia: três íons complexos, três formas.</p>
      <p>Este capítulo, de Química do IB em nível superior, começa com a evidência de subníveis nas primeiras energias de ionização e depois acompanha a primeira linha do bloco d: suas configurações eletrônicas, seus estados de oxidação, seus íons complexos, por que esses complexos são coloridos e por que alguns deles são atraídos por um campo magnético.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "Três íons complexos",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Quedas na energia de ionização", sub: "evidência dos subníveis",
    body: `
      <p class="lede">Ao longo do período 3, a primeira energia de ionização aumenta, porque a carga nuclear cresce enquanto os elétrons removidos estão na mesma camada. Mas ela cai duas vezes: do magnésio para o alumínio e do fósforo para o enxofre.</p>
      <p><b>Mg → Al</b> (${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, queda de ${M.DIPS.Al}). Os elétrons externos do magnésio são 3s<sup>2</sup>; o primeiro elétron removido do alumínio é 3p<sup>1</sup>. O subnível 3p tem energia maior que o 3s, e um elétron 3p é parcialmente blindado pelos elétrons 3s, de modo que é mais fácil de remover.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, queda de ${M.DIPS.S}). O fósforo tem 3p<sup>3</sup>, um elétron em cada orbital 3p. O quarto elétron 3p do enxofre precisa se emparelhar em um orbital que já está ocupado. A repulsão entre os elétrons emparelhados torna-o mais fácil de remover.</p>
      <p>Nenhuma das quedas ocorreria se uma camada fosse um único nível de energia. Elas são evidência de que cada camada se divide em <b>subníveis</b> (s, p, d…) e de que cada subnível é um conjunto de orbitais que comportam dois elétrons cada um. O mesmo padrão aparece no período 2, de Be para B e de N para O.</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "Período 3: sobe, com duas quedas",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "A primeira linha do bloco d", sub: "preenchimento do 3d depois do 4s",
    body: `
      <p class="lede">Do escândio (<i>Z</i> = 21) ao zinco (<i>Z</i> = 30), os elétrons entram no subnível 3d, depois que o 4s se preencheu: [Ar] 3d<sup>1</sup> 4s<sup>2</sup> para o Sc até [Ar] 3d<sup>10</sup> 4s<sup>2</sup> para o Zn.</p>
      <p>Dois átomos quebram o padrão. O cromo é ${M.config(D("Cr"))}, e não 3d<sup>4</sup> 4s<sup>2</sup>, e o cobre é ${M.config(D("Cu"))}, e não 3d<sup>9</sup> 4s<sup>2</sup>. Um subnível 3d semipreenchido ou completo, com as energias de 3d e 4s tão próximas, dá o arranjo de menor energia.</p>
      <p>Quando esses átomos formam íons, os <b>elétrons 4s são perdidos primeiro</b>, porque, uma vez ocupado o 3d, o 4s é o subnível externo, de maior energia:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>Assim, os íons da primeira linha diferem apenas no número de elétrons 3d que têm, e esse número, d<sup><i>n</i></sup>, decide sua cor e seu magnetismo.</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "Do escândio ao zinco",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "O que torna um elemento de transição", sub: "um subnível d incompleto",
    body: `
      <p class="lede">Um <b>elemento de transição</b> tem um subnível d incompleto em seu átomo ou em um de seus íons comuns.</p>
      <p>O escândio (3d<sup>1</sup>) se qualifica pelo átomo, mesmo que seu único íon, Sc<sup>3+</sup>, não tenha elétrons d. O zinco não: seu átomo é 3d<sup>10</sup> 4s<sup>2</sup> e seu único íon, Zn<sup>2+</sup>, é 3d<sup>10</sup>. Os compostos de zinco são brancos, e o zinco tem um único estado de oxidação.</p>
      <p>O subnível d incompleto confere as propriedades características:</p>
      <ul><li><b>estados de oxidação variáveis</b> (próxima página);</li>
      <li><b>íons complexos</b>, com ligantes ligados ao íon metálico;</li>
      <li><b>compostos coloridos</b>, por transições de elétrons entre orbitais d desdobrados;</li>
      <li><b>atividade catalítica</b>: Fe no processo de Haber, V<sub>2</sub>O<sub>5</sub> no processo de contato, Ni na hidrogenação, MnO<sub>2</sub> decompondo H<sub>2</sub>O<sub>2</sub>;</li>
      <li><b>propriedades magnéticas</b>, por elétrons d desemparelhados.</li></ul>
      <p>Como outros metais, eles também são densos, duros e de alto ponto de fusão, com elétrons deslocalizados tanto do 4s quanto do 3d.</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "O zinco, a exceção",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Estados de oxidação variáveis", sub: "elétrons 4s e 3d, com energias próximas",
    body: `
      <p class="lede">Os subníveis 4s e 3d têm energias próximas, de modo que um elemento de transição pode perder números diferentes de elétrons para formar íons ou compostos estáveis: ele tem vários estados de oxidação.</p>
      <p>Todos apresentam +2, pela perda dos dois elétrons 4s (exceto o escândio, que é sempre +3). Do escândio ao manganês, o estado de oxidação mais alto é igual ao total de elétrons 4s e 3d: Sc +3, Ti +4, V +5, Cr +6, Mn +7. Depois do manganês, a carga nuclear crescente prende os elétrons 3d com mais força, e o estado comum mais alto diminui.</p>
      <p>Estados de oxidação altos costumam aparecer em óxidos e oxiânions, em que o metal está ligado ao oxigênio: o Mn é +7 em MnO<sub>4</sub><sup>−</sup> e o Cr é +6 em Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>.</p>
      <p><b>Exemplo.</b> No KMnO<sub>4</sub>: K é +1 e cada O é −2, portanto</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "Estados de oxidação, de Sc a Zn",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Íons complexos", sub: "ligantes e ligações de coordenação",
    body: `
      <p class="lede">Um <b>íon complexo</b> é um íon metálico central ligado a moléculas ou íons ao redor chamados <b>ligantes</b>. Cada ligante tem um par isolado, que ele doa a um orbital vazio do íon metálico, formando uma <b>ligação de coordenação</b> (uma ligação covalente dativa).</p>
      <p>Os ligantes são bases de Lewis e o íon metálico é um ácido de Lewis. Ligantes comuns: H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>.</p>
      <p>O <b>número de coordenação</b> é o número de ligações de coordenação com o íon metálico. Ele define a forma: 6 é octaédrica, como em [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>; 4 é tetraédrica ou quadrada plana, como em [CuCl<sub>4</sub>]<sup>2−</sup>; 2 é linear, como em [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>.</p>
      <p>A carga de um complexo é a carga do íon metálico mais as cargas dos ligantes. <b>Exemplo.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>Portanto, ele contém ferro(III). Em [CuCl<sub>4</sub>]<sup>2−</sup>, ${M.CPLX[1].charge} = <i>x</i> + 4(−1), de modo que o cobre é +${M.oxOf(M.CPLX[1])}, como em [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>, em que os ligantes água são neutros.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "Ligantes entrando, ligantes saindo",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Desdobramento dos orbitais d", sub: "os ligantes criam dois níveis de energia",
    body: `
      <p class="lede">Em um íon livre, os cinco orbitais d têm a mesma energia. Em um complexo, os pares de elétrons dos ligantes repelem os elétrons d, e repelem alguns orbitais mais que outros, de modo que os orbitais d se <b>desdobram</b> em dois níveis.</p>
      <p>Em um complexo octaédrico, dois orbitais apontam diretamente para os ligantes e sobem em energia; três apontam entre eles e descem. A diferença entre os níveis é a energia de desdobramento, Δ<sub>o</sub>.</p>
      <p>Se o nível inferior tem um elétron e o nível superior tem espaço, um elétron pode ser promovido ao absorver um fóton cuja energia corresponda à diferença: <i>E</i> = <i>hc</i>/λ. A figura mostra o Cr<sup>3+</sup> (d<sup>3</sup>).</p>
      <p><b>Exemplo.</b> O [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> absorve mais intensamente em cerca de ${f(H2O.nm)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>Um íon sem elétrons d (Sc<sup>3+</sup>, d<sup>0</sup>) ou com subnível d completo (Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>) não pode fazer essa transição, de modo que seus compostos são incolores ou brancos.</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "Cinco orbitais viram dois níveis",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "A cor dos complexos", sub: "o que é absorvido e o que é visto",
    body: `
      <p class="lede">Um complexo absorve a luz de comprimento de onda cuja energia corresponde a Δ<sub>o</sub>. A cor que vemos é a luz que sobra: a <b>cor complementar</b> da absorvida, oposta a ela na roda de cores.</p>
      <p>O [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> absorve perto de ${f(H2O.nm)} nm, no amarelo, de modo que sua solução parece violeta. O [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> absorve perto de ${f(NH3.nm)} nm, no azul, de modo que parece amarelo-alaranjado. O [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> absorve no laranja e no vermelho, e é por isso que as soluções de cobre(II) são azuis.</p>
      <p>Os pares na roda: vermelho e verde, laranja e azul, amarelo e violeta. Um desdobramento maior significa um fóton de maior energia, um comprimento de onda absorvido menor e uma cor vista mais deslocada para o lado vermelho-laranja-amarelo.</p>
      <p>Só importa para a cor a luz na faixa visível, de cerca de 400 a 700 nm. Quando o desdobramento é tão grande que a absorção passa para o ultravioleta, como no [Cr(CN)<sub>6</sub>]<sup>3−</sup> em cerca de ${f(M.CR[3].nm)} nm, apenas a borda do violeta é absorvida e o composto parece amarelo-pálido.</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "Absorvido e visto",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "A série espectroquímica", sub: "o que define o tamanho do desdobramento",
    body: `
      <p class="lede">A energia de desdobramento, e portanto a cor, depende de três fatores: o metal, seu estado de oxidação e os ligantes.</p>
      <ul><li><b>O metal:</b> cargas nucleares e tamanhos de orbitais d diferentes dão desdobramentos diferentes.</li>
      <li><b>O estado de oxidação:</b> uma carga maior atrai os ligantes para mais perto, de modo que eles repelem mais os elétrons d e o desdobramento é maior. Os complexos de Fe<sup>3+</sup> se desdobram mais que os de Fe<sup>2+</sup> com os mesmos ligantes.</li>
      <li><b>Os ligantes:</b> ligantes com maior densidade de carga, ou que podem interagir mais fortemente com os orbitais d, desdobram-nos mais.</li></ul>
      <p>A <b>série espectroquímica</b> ordena os ligantes de campo fraco (Δ pequeno) a campo forte (Δ grande):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>A figura dá ao Cr<sup>3+</sup> seis de cada ligante, um de cada vez, ao longo da série: F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>. O Δ<sub>o</sub> cresce de ${f(M.kJ(M.CR[0].nm))} a ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>, e o comprimento de onda absorvido diminui de cerca de ${f(M.CR[0].nm)} nm para ${f(M.CR[3].nm)} nm.</p>
      <p>Trocar os ligantes muda a cor: adicionar amônia ao [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> azul dá o [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup> azul-violeta intenso, porque o NH<sub>3</sub> desdobra os orbitais d mais que a H<sub>2</sub>O.</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "Ligante por ligante",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Magnetismo", sub: "elétrons desemparelhados",
    body: `
      <p class="lede">Cada elétron se comporta como um minúsculo ímã. Em um par, os dois spins são opostos e se cancelam. Um átomo ou íon com elétrons <b>desemparelhados</b> tem um momento magnético resultante.</p>
      <p>Uma substância <b>paramagnética</b> tem elétrons desemparelhados e é atraída por um campo magnético; quanto mais elétrons desemparelhados, mais forte a atração. Uma substância <b>diamagnética</b> tem todos os elétrons emparelhados e é fracamente repelida por um campo.</p>
      <p>Para contar os elétrons d desemparelhados, preencha primeiro os cinco orbitais d um a um e só depois emparelhe (regra de Hund, para os complexos de spin alto tratados aqui). O Mn<sup>2+</sup> (d<sup>5</sup>) tem 5 elétrons desemparelhados, o máximo possível; o Fe<sup>2+</sup> (d<sup>6</sup>) tem 4; o Cu<sup>2+</sup> (d<sup>9</sup>) tem 1. O Sc<sup>3+</sup> (d<sup>0</sup>) e o Zn<sup>2+</sup> (d<sup>10</sup>) não têm nenhum e são diamagnéticos.</p>
      <p>Ferro, cobalto e níquel são <b>ferromagnéticos</b>: os elétrons desemparelhados de átomos vizinhos se alinham juntos em regiões chamadas domínios, de modo que esses metais podem ser magnetizados de forma permanente. O ferromagnetismo pertence ao sólido; o paramagnetismo, aos átomos ou íons isolados.</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "Atraído por elétrons desemparelhados",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "Primeiras energias de ionização dos elementos do período 3, do livreto de dados.", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "As duas quedas: um elétron 3p tem energia maior que um 3s (Mg → Al); um elétron 3p emparelhado é repelido por seu parceiro (P → S).", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "O elemento em que o marcador está agora.", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["1ª EI", `${p.ie} kJ/mol`], ["elétrons externos", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "Os orbitais 3s e 3p do elemento atual. O elétron vermelho é o que sua primeira ionização remove.", facts: () => [['3s', "um orbital"], ['3p', "três orbitais, preenchidos primeiro um elétron em cada"]] },
  tiles: { text: "A primeira linha do bloco d, do escândio ao zinco.", facts: () => [['Z', "21 a 30"]] },
  dMarker: { text: "O elemento em que o marcador está agora.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "Os orbitais 4s e 3d do átomo. No cromo e no cobre, um elétron 4s (vermelho) passou para o 3d.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "Zinco: 3d¹⁰ no átomo e no Zn²⁺. Sem subnível d incompleto, não é um elemento de transição.", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "Os estados de oxidação positivos comuns de cada elemento.", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "O estado comum mais alto: sobe uma unidade a cada passo até o +7 do manganês, que usa todos os sete elétrons 4s e 3d, e depois desce.", facts: () => [["Mn", "+7 no MnO₄⁻"]] },
  oxMarker: { text: "O elemento agora, seus estados em vermelho.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "O íon metálico central. Ele aceita pares de elétrons em orbitais vazios: um ácido de Lewis.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "Ligações de coordenação (dativas): os dois elétrons de cada ligação vêm do par isolado do ligante.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["ligações agora", String(C.n)]]; } },
  lig_oct: { text: "Seis ligantes água, octaédrico: [Cu(H₂O)₆]²⁺.", facts: () => [["número de coordenação", '6'], ['charge', "2+ (a água é neutra)"]] },
  lig_tet: { text: "Quatro ligantes cloreto, tetraédrico: [CuCl₄]²⁻.", facts: () => [["número de coordenação", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "Dois ligantes amônia, linear: [Ag(NH₃)₂]⁺.", facts: () => [["número de coordenação", '2'], ['charge', '1+']] },
  freeIon: { text: "Em um íon livre, os cinco orbitais d têm a mesma energia.", facts: () => [] },
  levels: { text: "Em um complexo octaédrico: três orbitais inferiores (t₂g) e dois superiores (e_g).", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "A energia de desdobramento Δo, definida pelo ligante.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "O Cr³⁺ tem três elétrons d, um em cada orbital t₂g. Absorver um fóton promove um deles ao e_g.", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "A luz absorvida: fótons cuja energia é igual a Δo.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "A roda de cores: a cor vista é oposta à cor absorvida.", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "A solução mostra a cor complementar da luz absorvida.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "Um ímã forte. Uma amostra paramagnética é puxada para o campo entre seus polos.", facts: () => [] },
  sample: { text: "Uma amostra de um composto do íon, pendurada em um fio: quanto mais elétrons desemparelhados, mais forte a atração.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "Os cinco orbitais 3d do íon, preenchidos um a um antes de qualquer emparelhamento.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["elétrons d", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};

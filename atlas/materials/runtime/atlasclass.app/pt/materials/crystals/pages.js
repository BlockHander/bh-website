// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Átomos e cristais", sub: "como os átomos se ligam e como se empilham",
    body: `
      <p class="lede">Um fio de cobre, uma viga de aço e um chip de silício são todos cristais: átomos empilhados em um padrão que se repete bilhões de vezes em todas as direções. O padrão, mais do que os próprios átomos, decide boa parte do comportamento do material.</p>
      <p>A figura é a menor parte que se repete no cobre, sua <b>célula unitária</b>: um cubo com um átomo em cada vértice e um no meio de cada face (vermelho). Reduza os átomos a pontos e o cubo aparece; devolva-lhes o tamanho real e eles se tocam.</p>
      <p>Este capítulo começa pelas ligações que mantêm os átomos unidos, depois monta as estruturas cristalinas comuns dos metais, conta quão compactamente elas se empacotam, prevê a densidade de um metal apenas a partir de sua célula, nomeia planos e direções dentro de um cristal e mostra como os raios X medem tudo isso. Termina com sólidos reais: muitos cristais crescidos juntos, ou nenhum cristal.</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "A célula unitária do cobre",
  },
  {
    kicker: '1.1', title: "Ligações nos sólidos", sub: "atração, repulsão e o fundo do poço",
    body: `
      <p class="lede">Dois átomos muito afastados mal percebem um ao outro. Aproximados, eles se atraem; muito próximos, suas nuvens de elétrons se sobrepõem e eles se repelem. A separação em que as duas se equilibram é o comprimento da ligação.</p>
      <p>A figura é um modelo de par de íons: Na<sup>+</sup> (azul) fixo, Cl<sup>−</sup> (vermelho) em movimento. Sua energia é uma atração mais uma repulsão,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>com <i>A</i> = ${M.PAIR.A} eV·nm e <i>n</i> = ${M.PAIR.n}. A força resultante é nula onde a curva é plana: em <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm, o fundo do poço, com <i>E</i><sub>0</sub> = ${f(M.E0)} eV. A profundidade do poço é a <b>energia de ligação</b>: poços profundos significam pontos de fusão altos e materiais rígidos; um poço estreito e íngreme significa um módulo de elasticidade alto.</p>
      <table class="data">
        <tr><th>ligação</th><th>como</th><th>exemplos</th><th>energia, direção</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Cada classe de material se apoia em um tipo: os metais em ligações metálicas, as cerâmicas em ligações iônicas e covalentes, os polímeros em ligações covalentes ao longo de cada cadeia e em ligações secundárias entre as cadeias.</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "Um par de íons e sua energia",
  },
  {
    kicker: '1.2', title: "Células unitárias", sub: "três cubos que formam a maioria dos metais",
    body: `
      <p class="lede">Um <b>cristal</b> é formado por átomos em uma <b>rede</b>, um padrão que se repete em três dimensões. A <b>célula unitária</b> é a menor caixa que, empilhada face a face, reconstrói o cristal inteiro. A maioria dos metais adota uma de três estruturas simples.</p>
      <table class="data">
        <tr><th>estrutura</th><th>átomos por célula</th><th>número de coordenação</th><th>exemplos</th></tr>
        <tr><td>cúbica simples (CS)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>só o polônio</td></tr>
        <tr><td>cúbica de corpo centrado (CCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>ferro (α), cromo, tungstênio</td></tr>
        <tr><td>cúbica de faces centradas (CFC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>cobre, alumínio, níquel, ouro</td></tr>
      </table>
      <p>Contando os átomos por célula: um átomo de vértice é compartilhado por 8 células, então conta <sup>1</sup>⁄<sub>8</sub>; um átomo de face (vermelho) por 2, então <sup>1</sup>⁄<sub>2</sub>; um átomo no centro do corpo (azul) pertence a uma só célula.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p>O <b>número de coordenação</b> é quantos vizinhos mais próximos cada átomo toca. Mais vizinhos, empacotamento mais compacto.</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "Cúbicas simples, de corpo centrado e de faces centradas",
  },
  {
    kicker: '1.3', title: "Quão compactamente os átomos se empacotam", sub: "a aresta da célula a partir do raio, e o fator de empacotamento",
    body: `
      <p class="lede">Trate os átomos como esferas rígidas de raio <i>R</i>. Em cada célula, eles se tocam ao longo de uma linha, e isso fixa a aresta <i>a</i> da célula.</p>
      <p>Na CCC, os átomos se tocam ao longo da <b>diagonal do corpo</b> (vermelho, à esquerda), que vai de vértice a centro a vértice: <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. Na CFC, eles se tocam ao longo de uma <b>diagonal da face</b> (à direita), de vértice a centro da face a vértice: <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p>O <b>fator de empacotamento atômico</b> é a fração da célula ocupada pelos átomos:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>A cúbica simples dá ${f(M.APF('sc'))}, a CCC ${f(M.APF('bcc'))}, a CFC ${f(M.APF('fcc'))}. Nenhum arranjo de esferas iguais supera ${f(M.APF('fcc'))}: a CFC é uma estrutura <b>compacta</b>. O empacotamento importa além da geometria: os planos compactos são os que deslizam quando um metal se dobra (Capítulo 4).</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "Esferas se tocando ao longo das diagonais",
  },
  {
    kicker: '1.4', title: "Densidade a partir da célula unitária", sub: "a massa de uma célula sobre o volume de uma célula",
    body: `
      <p class="lede">Um cristal é sua célula unitária repetida, então a densidade do cristal é a da célula: a massa dos átomos em uma célula dividida pelo volume da célula.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p><i>n</i> átomos por célula, <i>A</i> a massa atômica, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> átomos/mol.</p>
      <p><b>Exemplo: cobre.</b> CFC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. Então <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm, e</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>A densidade medida é ${cu[4]} g/cm<sup>3</sup>.</p>
      <table class="data">
        <tr><th>metal</th><th>estrutura</th><th><i>R</i> (nm)</th><th>ρ previsto</th><th>ρ medido</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>As pequenas diferenças são reais: um cristal real tem lacunas e impurezas (Capítulo 2), e o raio de esfera rígida é ele próprio uma média.</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "Um cristal é uma célula repetida",
  },
  {
    kicker: '1.5', title: "Empilhamento compacto", sub: "HC e CFC a partir das mesmas camadas",
    body: `
      <p class="lede">Disponha esferas iguais o mais juntas possível sobre uma mesa e cada uma toca outras seis: uma <b>camada compacta</b>, A. A camada seguinte, B (azul), fica na metade das cavidades de A. A terceira camada tem uma escolha.</p>
      <p>Sobre A de novo: <b>A B A B …</b>, a estrutura <b>hexagonal compacta</b> (HC) (à esquerda), com ${M.HCP.n} átomos por célula hexagonal e uma razão ideal entre altura e largura <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}. Magnésio, titânio, zinco e cobalto são HC.</p>
      <p>Sobre as cavidades que A não cobriu: <b>A B C A B C …</b> (C em vermelho, à direita). Essa é a CFC, vista ao longo de sua diagonal do corpo: suas camadas compactas são os planos {111}.</p>
      <p>Os dois empilhamentos preenchem a mesma fração do espaço, ${f(M.HCP_APF)}, e os dois dão a cada átomo ${M.HCP.cn} vizinhos. Eles diferem em quantas maneiras as camadas compactas podem deslizar: a CFC tem quatro conjuntos de planos compactos, a HC apenas um. Isso explica boa parte do motivo pelo qual o cobre e o alumínio CFC se dobram com facilidade na temperatura ambiente e o magnésio HC é mais difícil de conformar.</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "Empilhando camadas compactas",
  },
  {
    kicker: '1.6', title: "Direções e planos", sub: "índices de Miller",
    body: `
      <p class="lede">O deslizamento, a difração e o crescimento acontecem ao longo de direções particulares e em planos particulares, então os cristais precisam de um endereço para cada um. Os endereços são os <b>índices de Miller</b>, medidos em unidades da aresta da célula.</p>
      <p><b>Uma direção</b> [<i>uvw</i>] (azul): subtraia as coordenadas da origem do vetor das da ponta e elimine as frações. De (1, 0, 0) a (0, 1, ½) é (−1, 1, ½), então a direção é [2̄21]: uma barra marca um índice negativo.</p>
      <p><b>Um plano</b> (<i>hkl</i>) (vermelho): veja onde ele corta os três eixos, tome os inversos e elimine as frações. Um plano paralelo a um eixo o corta em ∞, dando índice 0.</p>
      <table class="data">
        <tr><th>interseções</th><th>inversos</th><th>plano</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Se um plano passa pela origem, desloque primeiro a origem para um vértice vizinho. Planos paralelos têm os mesmos índices: (100) é todo plano separado de outro por uma aresta da célula. Uma família de planos equivalentes é escrita entre chaves, {111}; uma de direções equivalentes, entre sinais de menor e maior, ⟨110⟩.</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "Planos e direções em uma célula cúbica",
  },
  {
    kicker: '1.7', title: "Difração de raios X", sub: "medindo o espaçamento dos planos",
    body: `
      <p class="lede">Os raios X têm comprimentos de onda próximos ao espaçamento dos planos atômicos, um décimo de nanômetro, então um cristal os espalha como uma rede de difração. Os raios refletidos por planos sucessivos saem em fase apenas em certos ângulos.</p>
      <p>O raio inferior percorre uma distância maior, dada pelos segmentos vermelhos: 2<i>d</i> sen θ. Quando isso é um número inteiro de comprimentos de onda, os raios se somam e o detector vê um pico. Essa é a <b>lei de Bragg</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>Exemplo.</b> Ferro α (CCC, <i>a</i> = ${X.a} nm), raios X de cobalto com λ = ${X.lambda} nm, planos (220), primeira ordem:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Um difratômetro varre 2θ e registra os picos; seus ângulos dão os espaçamentos dos planos e, a partir deles, a estrutura e a aresta da célula. Nem todo plano difrata: na CCC, só difratam os planos com <i>h</i> + <i>k</i> + <i>l</i> par; na CFC, só aqueles com <i>h</i>, <i>k</i>, <i>l</i> todos ímpares ou todos pares.</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Reflexão de Bragg",
  },
  {
    kicker: '1.8', title: "Grãos e vidro", sub: "policristais e sólidos não cristalinos",
    body: `
      <p class="lede">Uma peça fundida de metal não é um só cristal. Conforme se solidifica, cristais começam em muitos pontos (<b>núcleos</b>) e crescem, cada um com sua orientação, até se encontrarem. Cada cristal formado é um <b>grão</b>; onde dois se encontram há um <b>contorno de grão</b>.</p>
      <p>A maioria dos metais e cerâmicas de engenharia é <b>policristalina</b>. Os grãos costumam ter de micrômetros a milímetros de largura, e seu tamanho importa: grãos menores dão um metal mais resistente (Capítulo 4). Um <b>monocristal</b>, crescido sem nenhum contorno, é usado onde os contornos prejudicariam: lâminas de silício e as pás de turbina de motores a jato.</p>
      <p>Um policristal de grãos orientados ao acaso é <b>isotrópico</b>: tem as mesmas propriedades em todas as direções, embora cada grão sozinho seja <b>anisotrópico</b>.</p>
      <p>Alguns sólidos nunca cristalizam. Resfriados rápido o bastante, ou feitos de moléculas desajeitadas demais para se ordenar, eles mantêm a desordem de um líquido: nenhum padrão de longo alcance (à direita). São os sólidos <b>não cristalinos</b> ou <b>amorfos</b>: o vidro de janela, em parte a maioria dos polímeros e os vidros metálicos.</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "Grãos crescendo e vidro",
  },
];

export const PLATES = {
  fcccell: { text: "A célula unitária do cobre: cúbica de faces centradas. Oito átomos de vértice, cada um compartilhado por oito células, e seis átomos de face (vermelho), cada um compartilhado por duas: quatro átomos por célula.", facts: () => [['structure', 'FCC'], ["aresta da célula a", `${aCu.toFixed(4)} nm`], ["átomos por célula", `${C.fcc.n}`]] },
  ecurve: { text: "A energia potencial do par em função da separação: a atração (−A/r) vence longe, a repulsão (B/rⁿ) vence perto. A força é menos a inclinação.", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "O mínimo: força resultante nula, a separação de equilíbrio. Sua profundidade é a energia de ligação.", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺ (azul) fixo e Cl⁻ (vermelho) em movimento. A seta é a força resultante sobre o Cl⁻: para dentro enquanto a atração vence, para fora quando eles são comprimidos.", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "Cúbica simples: um átomo em cada vértice apenas. Cada um toca 6 vizinhos. Pouco compacta; só o polônio a tem.", facts: () => [["átomos por célula", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "Cúbica de corpo centrado: os vértices mais um átomo no centro (azul), que toca todos os oito vértices.", facts: () => [["átomos por célula", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "Cúbica de faces centradas: os vértices mais um átomo em cada face (vermelho). Cada átomo toca outros 12: compacta.", facts: () => [["átomos por célula", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "CCC com esferas de tamanho real: os átomos dos vértices não se tocam, só o do centro os toca.", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "A diagonal do corpo contém vértice, centro, vértice: quatro raios, com comprimento √3·a.", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "CFC com esferas de tamanho real: cada átomo de face toca os quatro vértices de sua face.", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "Uma diagonal da face contém vértice, centro da face, vértice: quatro raios, com comprimento √2·a.", facts: () => [['√2·a', '4R']] },
  block: { text: `Um pequeno cristal de cobre: ${4 ** 3} células unitárias. Um cristal real de um milímetro de largura tem cerca de 10¹⁹ delas.`, facts: () => [["células mostradas", `${4 ** 3}`], ["ρ previsto", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "Uma célula unitária: a massa de quatro átomos em um volume a³. Deslocada por arestas inteiras da célula, ela cai em um ponto idêntico: é isso que faz dela um cristal.", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "Hexagonal compacta: A B A B …, com a terceira camada bem sobre a primeira.", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["c/a ideal", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "As mesmas camadas empilhadas A B C (C em vermelho): cúbica de faces centradas, vista ao longo de uma diagonal do corpo.", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "A célula de referência: a origem em um vértice, os eixos ao longo das arestas, cada comprimento em unidades da aresta a da célula.", facts: () => [['units', 'a']] },
  plane: { text: "Um plano: interseções → inversos → eliminar frações. Paralelo a um eixo significa interseção ∞, índice 0.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "Uma direção: ponta menos origem, reduzida aos menores inteiros, entre colchetes.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "Planos paralelos de átomos, separados por uma distância d. Em um cristal cúbico, d depende só de a e dos índices.", facts: () => [["d (cúbico)", 'a/√(h²+k²+l²)']] },
  rays: { text: "Os raios X chegam com ângulo θ e saem com ângulo θ, como se fossem refletidos. Cada plano devolve um pouco; juntos eles se cancelam, a menos que estejam em fase.", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "O caminho extra do raio inferior, 2d sen θ. Um número inteiro de comprimentos de onda: um pico de difração.", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sen θ", `${M.pathDiff(th).toFixed(2)} λ`], ["Ângulo de Bragg aqui", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "O que um detector registra enquanto o ângulo varre: quase nada e depois um pico nítido onde a lei de Bragg vale.", facts: () => [["pico em", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "Um policristal se solidificando: cristais crescem a partir de núcleos separados, cada rede virada para o seu lado, até se encontrarem nos contornos de grão.", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "Um grão: um monocristal. Seu contorno é onde sua rede encontra a de um vizinho com um desencontro.", facts: () => [['inside', "uma orientação"]] },
  glass: { text: "Um sólido amorfo: átomos a cerca da distância certa dos vizinhos, mas sem padrão que se repita.", facts: () => [["ordem de longo alcance", 'none']] },
};

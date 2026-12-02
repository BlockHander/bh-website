// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Equações lineares", sub: "retas, planos e onde eles se encontram",
    body: `
      <p class="lede">Uma equação linear soma suas incógnitas, cada uma multiplicada por um número, e iguala o total a um número: ${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}. Sem quadrados, sem produtos de incógnitas, sem raízes quadradas. Um <b>sistema</b> é um conjunto de várias delas que devem valer ao mesmo tempo.</p>
      <p>Cada equação com três incógnitas é um plano no espaço. A figura mostra três:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>Conforme os lados direitos mudam, os planos deslizam sem girar, e o ponto onde os três se encontram se move com eles. Quando os planos se acomodam onde as equações os colocam, eles se encontram em exatamente um ponto, ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)}: confira que ele satisfaz as três.</p>
      <p>A álgebra linear é o estudo desses sistemas, e dos vetores e matrizes que os descrevem. Ela está por baixo da computação gráfica, do ajuste de dados, dos mecanismos de busca, do aprendizado de máquina, dos circuitos e da mecânica quântica, porque muitos problemas ou são lineares ou se resolvem aproximando-os por algo linear.</p>
    `,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Três planos, um ponto",
  },
  {
    kicker: '1.1', title: "Sistemas de equações lineares", sub: "uma solução, nenhuma ou infinitas",
    body: `
      <p class="lede">Uma <b>solução</b> de um sistema é uma lista de números que torna todas as equações verdadeiras ao mesmo tempo. O <b>conjunto solução</b> é o conjunto de todas elas. Dois sistemas são <b>equivalentes</b> quando têm o mesmo conjunto solução.</p>
      <p>Com duas incógnitas, cada equação é uma reta, e uma solução é um ponto que está em todas as retas. Duas retas só podem se encontrar de três maneiras, mostradas da esquerda para a direita na figura:</p>
      <ul>
        <li><b>Uma vez.</b> ${tex.inline("x + y = 3")} e ${tex.inline("x - y = 1")} se cruzam em ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)}: exatamente uma solução.</li>
        <li><b>Nunca.</b> ${tex.inline("x + y = 3")} e ${tex.inline("x + y = 1")} são paralelas. Nenhum ponto tem soma 3 e soma 1 ao mesmo tempo: nenhuma solução. O sistema é <b>incompatível</b>.</li>
        <li><b>Em toda parte.</b> ${tex.inline("2x + 2y = 6")} é a primeira equação dobrada, a mesma reta. Todo ponto dela é solução: infinitas.</li>
      </ul>
      <p>O ponto cinza anda sobre a primeira reta. Ele resolve o sistema apenas onde também está sobre a azul.</p>
      <p>Os mesmos três resultados valem para qualquer número de equações e incógnitas. Um sistema linear tem <b>nenhuma solução, exatamente uma ou infinitas</b>; nunca exatamente duas. Se tivesse duas, todo ponto da reta que passa por elas também seria solução.</p>
    `,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "Duas retas se encontram uma vez, nunca ou em toda parte",
  },
  {
    kicker: '1.2', title: "Escalonamento e formas escalonadas", sub: "simplificar as equações, manter as soluções",
    body: `
      <p class="lede">Um sistema é guardado como sua <b>matriz aumentada</b>: os coeficientes, depois uma barra, depois os lados direitos. Três <b>operações elementares com linhas</b> o transformam em um sistema equivalente: substituir uma linha por ela mesma mais um múltiplo de outra (<b>substituição</b>), trocar duas linhas de lugar (<b>troca</b>) e multiplicar uma linha por um número não nulo (<b>multiplicação por escalar</b>).</p>
      <p>Cada uma é reversível e preserva todas as soluções, então podem ser usadas livremente para simplificar. Tome ${tex.inline("x + 2y = 5")}, ${tex.inline("3x - y = 1")}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>A última matriz se lê ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)}. Na figura, cada operação gira uma reta, mas sempre em torno do mesmo ponto (1, 2): a nova linha é uma combinação de linhas que (1, 2) já satisfaz.</p>
      <p>Uma matriz está na <b>forma escalonada</b> quando as linhas inteiramente nulas ficam embaixo e a primeira entrada não nula de cada linha (seu <b>pivô</b>) fica à direita do pivô da linha de cima. Na <b>forma escalonada reduzida</b>, todo pivô é 1 e é a única entrada não nula de sua coluna. Toda matriz se escalona até exatamente uma forma escalonada reduzida.</p>
      <p>As colunas com pivô pertencem às <b>variáveis básicas</b>; as demais são <b>variáveis livres</b>, que podem assumir qualquer valor. Um sistema é compatível exatamente quando nenhuma linha se reduz a ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} com ${tex.inline(String.raw`c \ne 0`)}; então ele tem uma solução se não há variáveis livres e infinitas se há pelo menos uma. Esse procedimento é a <b>eliminação de Gauss</b>, embora matemáticos chineses o usassem, em tabuleiros de contagem, nos <i>Nove Capítulos sobre a Arte Matemática</i>, há cerca de dois mil anos.</p>
    `,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "As operações com linhas giram as retas, não a solução",
  },
  {
    kicker: '1.3', title: "Equações vetoriais", sub: "o mesmo sistema, lido pelas colunas",
    body: `
      <p class="lede">Um <b>vetor</b> em ${tex.inline(String.raw`\mathbb{R}^n`)} é uma lista de <i>n</i> números, escrita como uma coluna. Os vetores se somam entrada a entrada e se multiplicam por escalares entrada a entrada. Uma <b>combinação linear</b> de ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} é ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} para alguns coeficientes ${tex.inline('c_i')}.</p>
      <p>O sistema da página anterior pede coeficientes para suas colunas:</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>Lido por linhas, são de novo as duas equações. Lido como vetores, pergunta: quanto de ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} e quanto de ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} somam <b>b</b>? A figura coloca ${tex.inline(String.raw`x_1\mathbf{a}_1`)} e ${tex.inline(String.raw`x_2\mathbf{a}_2`)} ponta com cauda. Com os coeficientes do escalonamento, ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} e ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)}, eles chegam exatamente a <b>b</b>:</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>Duas imagens de um mesmo problema: a <b>visão por linhas</b> (retas que se cruzam) e a <b>visão por colunas</b> (setas que se combinam). Uma equação vetorial ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} tem as mesmas soluções que o sistema cuja matriz aumentada é ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)}.</p>
    `,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b, ponta com cauda",
  },
  {
    kicker: '1.4', title: "A equação matricial Ax = b", sub: "e o espaço gerado pelas colunas",
    body: `
      <p class="lede">O produto de uma matriz <i>A</i> de colunas ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} por um vetor <b>x</b> em ${tex.inline(String.raw`\mathbb{R}^n`)} é a combinação das colunas com as entradas de <b>x</b> como coeficientes: ${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}. Assim, um sistema, uma equação vetorial e a <b>equação matricial</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} são três maneiras de escrever um só problema.</p>
      <p>O <b>espaço gerado</b> por um conjunto de vetores é o conjunto de todas as combinações lineares deles. ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tem solução exatamente quando <b>b</b> está no espaço gerado pelas colunas de <i>A</i>.</p>
      <p>Na figura, ${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} e ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} geram um plano pela origem, o plano ${tex.inline("x_3 = x_1 + x_2")}. A seta vermelha é uma combinação cujos coeficientes passeiam; ela nunca sai do plano. O vetor ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} está sobre ele. O vetor ${tex.inline(cv(M.BOUT))} não está, já que ${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)}, e o escalonamento também diz isso:</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>A última linha diz ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)}: nenhuma solução. Para uma matriz <i>m</i> × <i>n</i>, as afirmações a seguir são todas verdadeiras ou todas falsas: ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tem solução para todo <b>b</b>; as colunas geram ${tex.inline(String.raw`\mathbb{R}^m`)}; <i>A</i> tem um pivô em toda linha. Duas colunas nunca podem gerar ${tex.inline(String.raw`\mathbb{R}^3`)}: dão no máximo dois pivôs para três linhas.</p>
    `,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "Dois vetores geram um plano em R³",
  },
  {
    kicker: '1.5', title: "Conjuntos solução de sistemas lineares", sub: "uma solução particular mais as homogêneas",
    body: `
      <p class="lede">Um sistema ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} é <b>homogêneo</b>. Ele sempre tem a <b>solução trivial</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)}, e tem outras exatamente quando tem uma variável livre.</p>
      <p>Tome a equação única ${tex.inline("x_1 + 2x_2 = 0")}. Seja ${tex.inline("x_2 = t")} livre; então ${tex.inline("x_1 = -2t")}, e toda solução é</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>Esta é a <b>forma vetorial paramétrica</b>: uma reta pela origem, azul na figura. Agora mude o lado direito para ${M.EQ[2]}: ${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}. Uma solução é ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)}, já que ${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)}. Todas elas são</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>a reta vermelha: a azul deslocada por <b>p</b>. A figura move <i>t</i>: a seta azul ${tex.inline(String.raw`t\mathbf{v}`)} é uma solução homogênea, e a mesma seta, partindo da ponta de <b>p</b>, termina sobre a reta vermelha.</p>
      <p>Isso vale para todo sistema compatível: <b>as soluções de</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>são uma solução particular mais toda solução de</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)}. A razão cabe em uma linha: se ${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} e ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)}, então ${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}.</p>
    `,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv, ao lado de x = tv",
  },
  {
    kicker: '1.6', title: "Independência linear", sub: "quando nenhum vetor é desperdiçado",
    body: `
      <p class="lede">Os vetores ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} são <b>linearmente independentes</b> se os únicos coeficientes que tornam ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} são todos nulos. Se alguns coeficientes, não todos nulos, tornam a soma nula, os vetores são <b>linearmente dependentes</b>, e essa equação é uma <b>relação de dependência</b>.</p>
      <p>Tome ${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)}. Como ${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)},</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>Na figura, os três vetores multiplicados pelos coeficientes, colocados ponta com cauda, fecham um laço e terminam onde começaram. É assim que a dependência se parece: um dos vetores é combinação dos outros e não acrescenta nada ao espaço gerado por eles. Aqui ${tex.inline(String.raw`\mathbf{v}_1`)} e ${tex.inline(String.raw`\mathbf{v}_2`)} sozinhos já geram todo o ${tex.inline(String.raw`\mathbb{R}^2`)}.</p>
      <p>Testar isso é escalonar: as colunas de <i>A</i> são independentes exatamente quando ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} tem apenas a solução trivial, o que acontece exatamente quando toda coluna tem pivô. Alguns atalhos:</p>
      <ul>
        <li>Dois vetores são dependentes exatamente quando um é múltiplo do outro.</li>
        <li>Todo conjunto que contém <b>0</b> é dependente.</li>
        <li>Mais vetores do que entradas é sempre dependente: <i>p</i> vetores em ${tex.inline(String.raw`\mathbb{R}^n`)} com ${tex.inline("p > n")} não podem ter todos pivô, pois há só <i>n</i> linhas. Três vetores em ${tex.inline(String.raw`\mathbb{R}^2`)}, como estes, são dependentes antes de qualquer conta.</li>
      </ul>
    `,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "Uma relação de dependência, fechando um laço",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6: todo ponto cujas coordenadas somam 6. Sua normal, ⟨1, 1, 1⟩, é a linha dos coeficientes.", facts: () => [['normal', '⟨1, 1, 1⟩'], ["lado direito", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5. Mudar o lado direito desliza o plano ao longo de sua normal ⟨1, −1, 2⟩ sem girá-lo.", facts: s => [['normal', '⟨1, −1, 2⟩'], ["lado direito agora", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1, o terceiro plano. Quaisquer dois planos se encontram em uma reta; o terceiro plano corta essa reta em um ponto.", facts: s => [['normal', '⟨2, 1, −1⟩'], ["lado direito agora", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "O único ponto sobre os três planos. Como a normal de nenhum plano é combinação das outras duas, há sempre exatamente um, por onde quer que os planos deslizem.", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["em repouso", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3: todos os pontos cujas coordenadas somam 3.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1, inclinação 1. Inclinações diferentes: as retas se cruzam exatamente uma vez.", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "O único ponto sobre as duas retas: 2 + 1 = 3 e 2 − 1 = 1.", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "Um ponto se movendo ao longo de x + y = 3. Ele resolve o sistema apenas em (2, 1).", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1: a mesma inclinação, outro coeficiente linear. Retas paralelas nunca se encontram.", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "Todo ponto da primeira reta tem x + y = 3, nunca 1: o sistema é incompatível.", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3.", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 é x + y = 3 multiplicada por 2: os mesmos pontos, a mesma reta.", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "Todo ponto da reta resolve as duas equações: infinitas soluções, uma para cada x.", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "Linha 1. O último passo subtrai 2 × a linha 2 dela, deixando x = 1: uma reta vertical.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "Linha 2. Subtrair 3 × a linha 1 elimina x, deixando −7y = −14: uma reta horizontal, y = 2.", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "A solução. Cada operação com linhas substitui uma linha por uma combinação de linhas, e toda combinação de equações que (1, 2) satisfaz também é satisfeita por (1, 2).", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "As colunas da matriz dos coeficientes, a₁ = ⟨1, 3⟩ e a₂ = ⟨2, −1⟩: os coeficientes de x e os coeficientes de y.", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "x₁ cópias de a₁. Aumentar x₁ desliza ao longo da reta que passa por a₁.", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "x₂ cópias de a₂, começando onde x₁a₁ termina. As duas juntas chegam a b quando x₁ = 1 e x₂ = 2.", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "O lado direito como um vetor, b = ⟨5, 1⟩.", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "Toda combinação de a₁ e a₂. Cada ponto tem x₃ = x₁ + x₂, já que as duas colunas têm. O plano passa pela origem (os dois coeficientes valem 0).", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "As duas colunas. Nenhuma é múltiplo da outra, então juntas geram um plano, não só uma reta.", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "Uma combinação s·a₁ + t·a₂ com s e t passeando. Por mais que os coeficientes mudem, a ponta fica no plano.", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂. Está no espaço gerado, portanto Ax = b tem a solução x = ⟨1, 1⟩.", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ está fora do plano: logo acima dele o plano está na altura 2, onde fica ⟨1, 1, 2⟩, e ele está em 0. Nenhum coeficiente o alcança.", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "As soluções de x₁ + 2x₂ = 0: a reta pela origem na direção v = ⟨−2, 1⟩.", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "As soluções de x₁ + 2x₂ = 4: a mesma direção, passando por p. Paralela à reta homogênea, nunca passa pela origem.", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "Uma solução particular, p = ⟨2, 1⟩. Qualquer outra serviria: ⟨4, 0⟩ dá a mesma reta.", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v, uma solução da equação homogênea, desenhada a partir da origem e de novo a partir de p.", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "Três vetores em R². Só duas entradas cada um, portanto no máximo dois pivôs: eles precisam ser dependentes.", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "O primeiro trecho, coeficiente 1 em v₁.", facts: () => [['weight', '1']] },
  iL2: { text: "O segundo trecho, coeficiente 1 em v₂, a partir da ponta de v₁. Juntos chegam a ⟨3, 3⟩ = v₃.", facts: () => [['weight', '1'], ["até agora", vec(M.V3)]] },
  iL3: { text: "O coeficiente −1 em v₃ traz o caminho de volta: v₁ + v₂ − v₃ = 0, uma relação de dependência.", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};

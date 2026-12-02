// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Determinantes", sub: "quanto uma matriz estica o espaço",
    body: `
      <p class="lede">Uma matriz quadrada tem um número que diz quanto ela estica o espaço: o seu <b>determinante</b>. Aplique ${tex.inline(String.raw`A = ${mt(A)}`)} ao cubo unitário e o cubo se torna uma caixa inclinada, um <b>paralelepípedo</b>, com as colunas de <i>A</i> como arestas. Seu volume é ${tex.inline(String.raw`|\det A| = ${M.D3}`)}.</p>
      <p>Toda região, e não só o cubo, tem o volume multiplicado pelo mesmo fator: uma bola de volume 2 se torna uma bola torta de volume ${2 * M.D3}. No plano, um determinante 2 × 2 multiplica áreas.</p>
      <p>O sinal diz se a matriz preserva a orientação do espaço (positivo) ou a transforma em uma imagem no espelho (negativo). E um determinante igual a 0 diz que a matriz achata o espaço, que é exatamente quando ela não pode ser desfeita. Esse único teste, ${tex.inline(String.raw`\det A \ne 0`)}, entra na lista do teorema da matriz invertível.</p>
    `,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "O cubo unitário se torna uma caixa de volume 5",
  },
  {
    kicker: '3.1', title: "O determinante 2 × 2 como uma área", sub: "ad − bc, recortado de um retângulo",
    body: `
      <p class="lede">Para ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}, e ${tex.inline(String.raw`|\det A|`)} é a área do paralelogramo formado pelas colunas ${tex.inline(String.raw`\langle a, c\rangle`)} e ${tex.inline(String.raw`\langle b, d\rangle`)}.</p>
      <p>A figura verifica isso para ${tex.inline(String.raw`A = ${mt(M.AR)}`)}. O retângulo em volta do paralelogramo é ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}. Fora do paralelogramo há dois triângulos de área ${tex.inline(String.raw`\tfrac12 ac`)}, dois de área ${tex.inline(String.raw`\tfrac12 bd`)} e dois retângulos pequenos de área <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>Com esses números, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}. Desenvolver o lado esquerdo prova a fórmula para qualquer paralelogramo nessa posição.</p>
      <p>Notação: o determinante também se escreve com barras retas, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}. A transformação matricial ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} multiplica toda área por ${tex.inline(String.raw`|\det A|`)}: ela leva o quadrado unitário a este paralelogramo, e qualquer figura é ladrilhada por quadradinhos minúsculos.</p>
    `,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: o retângulo menos seus cantos",
  },
  {
    kicker: '3.2', title: "Desenvolvimento por cofatores", sub: "determinantes de qualquer tamanho",
    body: `
      <p class="lede">Um determinante <i>n</i> × <i>n</i> é construído a partir de outros (<i>n</i> − 1) × (<i>n</i> − 1). Elimine a linha <i>i</i> e a coluna <i>j</i> de <i>A</i> para obter o <b>menor complementar</b> ${tex.inline('A_{ij}')}; o <b>cofator</b> é ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}, com os sinais em padrão de tabuleiro de xadrez. Então, ao longo da primeira linha,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>Para a matriz da abertura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>Desenvolver ao longo de qualquer linha ou de qualquer coluna dá o mesmo número, então escolha a que tem mais zeros. Para uma matriz <b>triangular</b>, desenvolver pela primeira coluna repetidas vezes deixa apenas o produto da diagonal: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}.</p>
      <p>O desenvolvimento por cofatores é uma definição, não um método: um determinante 25 × 25 tem ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} termos. O escalonamento (próxima página) precisa de cerca de ${tex.inline(String.raw`\tfrac23 n^3`)} operações, aproximadamente dez mil para <i>n</i> = 25.</p>
      <p>Na figura, a terceira aresta da caixa desliza paralelamente à primeira. A caixa se inclina, mas seu volume continua ${M.D3}: somar um múltiplo de uma coluna a outra nunca muda um determinante.</p>
    `,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "A caixa se inclina; seu volume continua 5",
  },
  {
    kicker: '3.3', title: "Propriedades dos determinantes", sub: "o que as operações com linhas fazem",
    body: `
      <p class="lede">Cada operação com linhas altera o determinante de um modo fixo:</p>
      <ul>
        <li><b>Substituição</b> (somar um múltiplo de uma linha a outra): nenhuma mudança.</li>
        <li><b>Troca</b> (trocar duas linhas de lugar): o sinal se inverte.</li>
        <li><b>Multiplicação</b> de uma linha por <i>k</i>: o determinante é multiplicado por <i>k</i>.</li>
      </ul>
      <p>Como ${tex.inline(String.raw`\det A^T = \det A`)}, o mesmo vale para operações com colunas, que a figura mostra. Partindo de ${tex.inline(String.raw`${mt(M.PR)}`)}, ela substitui a segunda coluna por ela mesma menos ⅓ da primeira. O paralelogramo é cisalhado até ficar em pé, e sua área continua ${M.det2(M.PR)}. Depois ela dobra a segunda coluna, e a área dobra para ${g(M.det2(M.PR_SCALED))}.</p>
      <p>Isso dá o modo prático de calcular: escalone até a forma escalonada <i>U</i>, usando apenas substituições e trocas, e então ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, em que <i>r</i> é o número de trocas.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>E explica o fato-chave: o escalonamento nunca transforma um determinante não nulo em 0, nem o contrário, de modo que <b>A é invertível exatamente quando det A ≠ 0</b>. Uma matriz com duas linhas iguais, uma linha nula ou colunas dependentes tem determinante 0. Note também ${tex.inline(String.raw`\det(kA) = k^n \det A`)} para uma matriz <i>n</i> × <i>n</i>: toda linha é multiplicada.</p>
    `,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "Uma substituição mantém a área; uma multiplicação por 2 a dobra",
  },
  {
    kicker: '3.4', title: "O determinante de um produto", sub: "os fatores de estiramento se multiplicam",
    body: `
      <p class="lede">Para matrizes quadradas de mesmo tamanho,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>Vendo como estiramento, isso não surpreende. <i>AB</i> aplica <i>B</i> e depois <i>A</i>. <i>B</i> multiplica toda área por ${tex.inline(String.raw`|\det B|`)}, e depois <i>A</i> multiplica por ${tex.inline(String.raw`|\det A|`)}. Na figura,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>O quadrado unitário se torna um paralelogramo de área ${M.det2(M.PB)}, e depois um de área ${M.det2(M.PAB)}.</p>
      <p>Consequências: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, porque ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; e ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}. Mas somas não se comportam assim: ${tex.inline(String.raw`\det(A + B)`)} em geral não é ${tex.inline(String.raw`\det A + \det B`)}. Por exemplo ${tex.inline(String.raw`\det I + \det I = 2`)}, enquanto ${tex.inline(String.raw`\det(2I) = 4`)} para matrizes 2 × 2.</p>
    `,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "Área ×2 e depois ×3: ×6 no total",
  },
  {
    kicker: '3.5', title: "Orientação: determinantes negativos", sub: "imagens no espelho",
    body: `
      <p class="lede">A área nunca é negativa, mas determinantes podem ser. O sinal registra a <b>orientação</b>. Ir da primeira coluna para a segunda no sentido anti-horário, como de <b>e</b>₁ para <b>e</b>₂, dá um determinante positivo; no sentido horário, um negativo.</p>
      <p>A figura leva a identidade até a reflexão ${tex.inline(String.raw`${mt(M.REF)}`)} passando pelas matrizes ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}. O determinante cai de 1, passa por 0, onde a bandeira é esmagada sobre uma reta vertical, até −1, onde ela reaparece lida de trás para a frente. Um caminho contínuo de matrizes de uma orientação à outra precisa passar pelo determinante 0: não há como transformar uma mão esquerda em uma mão direita só esticando e girando.</p>
      <p>Trocar duas colunas troca a ordem das arestas, e por isso inverte o sinal. Em três dimensões o sinal diz se as colunas formam um conjunto de orientação direita, como ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, ou esquerda. O <b>produto vetorial</b> da física vem daqui: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, um volume com sinal.</p>
    `,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "Passando pelo det 0 até uma imagem no espelho",
  },
  {
    kicker: '3.6', title: "Regra de Cramer", sub: "soluções como razões de determinantes",
    body: `
      <p class="lede">Para uma matriz invertível <i>A</i> de ordem <i>n</i> × <i>n</i>, a solução de ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tem entradas</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>em que ${tex.inline(String.raw`A_i(\mathbf{b})`)} é <i>A</i> com a coluna <i>i</i> substituída por <b>b</b>. Para ${tex.inline(String.raw`A = ${mt(M.CA)}`)} e ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>A figura mostra por quê, para ${tex.inline('x_1')}. O paralelogramo azul sobre ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} tem área det <i>A</i>. Estique seu primeiro lado até ${tex.inline(String.raw`x_1\mathbf{a}_1`)} e a área é multiplicada por ${tex.inline('x_1')}. Agora deslize esse lado ao longo de ${tex.inline(String.raw`\mathbf{a}_2`)} até alcançar ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}: um cisalhamento, que mantém a área. Assim, o paralelogramo sobre <b>b</b> e ${tex.inline(String.raw`\mathbf{a}_2`)}, de área ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}, é ${tex.inline('x_1')} vezes o azul.</p>
      <p>A regra de Cramer é uma boa ferramenta para sistemas 2 × 2 e 3 × 3 e para demonstrações: ela mostra como a solução muda quando as entradas mudam. Para sistemas grandes é lenta demais; os computadores escalonam. Aplicada às colunas de <i>I</i>, ela dá a <b>fórmula da adjunta</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}, que para 2 × 2 é o conhecido “troca e muda o sinal”.</p>
    `,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ como razão de áreas",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "O cubo unitário levado por A: a caixa sobre as três colunas de A. Seu volume cresce de 1 a |det A| = 5.", facts: s => { const X = M.openAt(P('open', s)); return [["volume agora", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "As imagens de e₁, e₂, e₃: as colunas de A, ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩, com toda a intensidade.", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "O paralelogramo sobre ⟨3, 1⟩ e ⟨1, 2⟩. Sua área é 3·2 − 1·1 = 5.", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "As duas colunas de A: ⟨a, c⟩ e ⟨b, d⟩.", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "O retângulo que contém o paralelogramo, (a + b) por (c + d).", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "O que fica fora do paralelogramo: quatro triângulos e dois quadrados, 7 unidades quadradas no total.", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "A caixa sobre as colunas de A, com a terceira coluna substituída por a₃ + s·a₁. Inclinar ao longo de uma aresta mantém a base e a altura, e portanto o volume.", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "As colunas; a terceira desliza paralelamente à primeira.", facts: s => { const X = M.cofAt(P('cof', s)); return [["terceira coluna", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "O paralelogramo de [[3, 1], [1, 2]] antes de qualquer operação com colunas.", facts: () => [['area', '5']] },
  pPar: { text: "O paralelogramo da matriz do momento.", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "Primeira coluna ⟨3, 1⟩ fixa; a segunda cisalhada até ficar em pé e depois dobrada.", facts: s => { const X = M.propsAt(P('props', s)); return [["coluna 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "O quadrado unitário, de área 1.", facts: () => [['area', '1']] },
  mSq: { text: "O quadrado unitário sob B e depois também sob A. Sua área é o produto dos dois fatores de estiramento.", facts: s => [["área agora", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "A bandeira antes: lida da esquerda para a direita, com o mastro à esquerda.", facts: () => [['det', '1']] },
  rFlag: { text: "A bandeira sob [[1 − 2t, 0], [0, 1]]. Em t = ½ ela é um segmento (det 0); em t = 1 é uma imagem no espelho (det −1).", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "A primeira coluna vai de ⟨1, 0⟩ passando por ⟨0, 0⟩ até ⟨−1, 0⟩: a volta dela até a segunda coluna passa de anti-horária a horária.", facts: s => [["coluna 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "O paralelogramo sobre as colunas de A, de área det A = 5.", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "Seu primeiro lado esticado até x₁a₁ = 2a₁ e depois deslizado ao longo de a₂ até b. Esticar dobrou a área; deslizar a manteve.", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["primeiro lado", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: o lado direito do sistema.", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, a aresta que os dois paralelogramos compartilham.", facts: () => [['a₂', '⟨1, 3⟩']] },
};

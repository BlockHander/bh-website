// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Matrizes e transformações", sub: "toda matriz é uma função do espaço",
    body: `
      <p class="lede">O capítulo 1 usou uma matriz para guardar um sistema. Este capítulo a lê do outro lado: uma matriz é uma máquina que recebe um vetor e devolve outro, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}. Alimentada com todos os vetores do plano de uma vez, ela move o plano inteiro.</p>
      <p>A figura leva o papel quadriculado por três matrizes em sequência: um cisalhamento, um estiramento e uma rotação. Por mais que o papel seja empurrado, suas linhas continuam retas, retas paralelas continuam paralelas e retas igualmente espaçadas continuam igualmente espaçadas, e a origem nunca se move. Essas são as marcas de uma <b>transformação linear</b>.</p>
      <p>As setas vermelha e azul mostram onde caem os dois vetores unitários ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} e ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)}. Elas são as colunas da matriz e determinam todo o resto: cada ponto da malha é tantos passos de um mais tantos do outro.</p>
      <p>Tudo o que um computador desenha em 2D ou 3D, de uma fonte a um quadro de filme, é posicionado assim, multiplicando coordenadas por matrizes.</p>
    `,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "O plano, cisalhado, esticado e girado",
  },
  {
    kicker: '2.1', title: "Transformações lineares", sub: "somas e múltiplos passam direto",
    body: `
      <p class="lede">Uma <b>transformação</b> <i>T</i> de ${tex.inline(String.raw`\mathbb{R}^n`)} em ${tex.inline(String.raw`\mathbb{R}^m`)} associa a cada vetor <b>x</b> de ${tex.inline(String.raw`\mathbb{R}^n`)} uma <b>imagem</b> ${tex.inline(String.raw`T(\mathbf{x})`)} em ${tex.inline(String.raw`\mathbb{R}^m`)}. Ela é <b>linear</b> quando, para todos os vetores e escalares,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>Toda transformação matricial ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} é linear, porque ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} e ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}. Uma aplicação linear sempre leva <b>0</b> em <b>0</b>, de modo que ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, uma translação, não é linear.</p>
      <p>A figura aplica ${tex.inline(String.raw`A = ${mt(M.AL)}`)} a ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} e à soma deles ${tex.inline(cv(M.LW))}:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>O paralelogramo sobre <b>u</b> e <b>v</b> é levado ao paralelogramo sobre <i>A</i><b>u</b> e <i>A</i><b>v</b>, e sua diagonal à diagonal. É só isso que a linearidade diz, desenhado: <b>aplicações lineares levam paralelogramos a paralelogramos</b>. Combinando as duas regras, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: uma aplicação linear respeita toda combinação linear. Os engenheiros chamam isso de <b>princípio da superposição</b>.</p>
    `,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "A matriz de uma transformação linear", sub: "suas colunas são as imagens de e₁ e e₂",
    body: `
      <p class="lede">Todo vetor é uma combinação dos vetores unitários, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, de modo que, pela linearidade, ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}. Saber para onde vão os vetores unitários diz para onde vai tudo.</p>
      <p>Assim, toda transformação linear de ${tex.inline(String.raw`\mathbb{R}^n`)} em ${tex.inline(String.raw`\mathbb{R}^m`)} é uma transformação matricial, pela sua <b>matriz canônica</b></p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>Para achar uma matriz, pergunte onde cai cada vetor unitário e escreva as respostas como colunas. As quatro da figura:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>As colunas da rotação são ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} e ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}, portanto suas entradas exatas são ${tex.inline(String.raw`\tfrac12`)} e ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}.</p>
      <p>Uma transformação é <b>injetora</b> se não há dois vetores com a mesma imagem, o que para uma matriz significa que suas colunas são linearmente independentes. Ela é <b>sobrejetora</b> se todo vetor de ${tex.inline(String.raw`\mathbb{R}^m`)} é uma imagem, o que significa que suas colunas geram ${tex.inline(String.raw`\mathbb{R}^m`)}. A projeção não é nenhuma das duas: ela achata o plano sobre o eixo <i>x</i>, levando ⟨1, 0⟩ e ⟨1, 1⟩ ao mesmo lugar e nada fora do eixo.</p>
    `,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "Quatro matrizes canônicas, por suas colunas",
  },
  {
    kicker: '2.3', title: "Operações com matrizes", sub: "multiplicar é fazer uma transformação e depois a outra",
    body: `
      <p class="lede">Matrizes do mesmo tamanho se somam entrada a entrada e se multiplicam por escalares entrada a entrada. A operação interessante é o produto. Aplicar <i>B</i> e depois <i>A</i> leva <b>x</b> a ${tex.inline(String.raw`A(B\mathbf{x})`)}; a única matriz que faz as duas coisas é o <b>produto</b> <i>AB</i>, cujas colunas são <i>A</i> vezes as colunas de <i>B</i>:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>Entrada por entrada, esta é a <b>regra linha por coluna</b>: a entrada (<i>i</i>, <i>j</i>) de <i>AB</i> é a linha <i>i</i> de <i>A</i> multiplicada escalarmente pela coluna <i>j</i> de <i>B</i>. <i>AB</i> existe quando <i>A</i> tem tantas colunas quanto <i>B</i> tem linhas: uma matriz <i>m</i> × <i>n</i> vezes uma <i>n</i> × <i>p</i> é <i>m</i> × <i>p</i>.</p>
      <p>A ordem importa. Seja <i>A</i> a rotação do plano de 90° e <i>B</i> um cisalhamento:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>Cisalhar e depois girar (<i>AB</i>, à esquerda) e girar e depois cisalhar (<i>BA</i>, à direita) deixam a bandeira em lugares diferentes. Em geral ${tex.inline(String.raw`AB \ne BA`)}, e ${tex.inline(String.raw`AB = AC`)} não significa ${tex.inline(String.raw`B = C`)}. O que vale: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, e a identidade <i>I</i> não muda nada.</p>
      <p>A <b>transposta</b> ${tex.inline(String.raw`A^T`)} troca linhas e colunas, e inverte a ordem dos produtos: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. Potências são produtos repetidos: ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>
    `,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB e BA: os mesmos dois movimentos, em duas ordens",
  },
  {
    kicker: '2.4', title: "A inversa de uma matriz", sub: "desfazer uma transformação",
    body: `
      <p class="lede">Uma matriz quadrada <i>A</i> é <b>invertível</b> quando alguma matriz ${tex.inline('A^{-1}')} a desfaz: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}. Então ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tem exatamente uma solução para cada <b>b</b>, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}.</p>
      <p>Para uma matriz 2 × 2 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} com ${tex.inline(String.raw`ad - bc \ne 0`)}, troque as posições da diagonal, troque o sinal das demais entradas e divida por ${tex.inline("ad - bc")}. A matriz da figura tem ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>Na figura, <i>A</i> leva a bandeira, e o ponto <b>x</b> = ${vec(M.IX)} a <b>b</b> = ${vec(M.IB)}; então ${tex.inline('A^{-1}')} traz os dois de volta.</p>
      <p>Para matrizes maiores, escalone <i>A</i> ao lado de <i>I</i>: se <i>A</i> se reduz a <i>I</i>, os mesmos passos transformam <i>I</i> em ${tex.inline('A^{-1}')}, e se não se reduz, <i>A</i> não tem inversa.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>As inversas invertem a ordem dos produtos, como tirar as meias e os sapatos: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. Também ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} e ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}.</p>
    `,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A, e depois A⁻¹ a traz de volta",
  },
  {
    kicker: '2.5', title: "O teorema da matriz invertível", sub: "muitas perguntas, uma resposta",
    body: `
      <p class="lede">Para uma matriz quadrada <i>A</i> de ordem <i>n</i> × <i>n</i>, as afirmações a seguir são <b>todas verdadeiras ou todas falsas</b>:</p>
      <ul>
        <li><i>A</i> é invertível.</li>
        <li><i>A</i> se escalona até <i>I</i>; tem <i>n</i> pivôs.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} tem apenas a solução trivial; as colunas são linearmente independentes; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} é injetora.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} tem solução para todo <b>b</b>; as colunas geram ${tex.inline(String.raw`\mathbb{R}^n`)}; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} é sobrejetora.</li>
        <li>${tex.inline('A^T')} é invertível; ${tex.inline(String.raw`\det A \ne 0`)} (capítulo 3).</li>
      </ul>
      <p>Para matrizes quadradas, portanto, injetora e sobrejetora andam juntas. A figura mostra como é falhar. ${tex.inline(String.raw`S = ${mt(M.SG)}`)} tem colunas sobre uma mesma reta, já que ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}. Ela esmaga o plano inteiro sobre essa reta (azul): toda saída é um múltiplo de ⟨2, 1⟩, de modo que ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} não tem solução para nenhum <b>b</b> fora dela.</p>
      <p>E ela não é injetora: todo múltiplo de ${vec(M.SG_NULL)} (vermelho) cai em <b>0</b>, já que ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}. Retas inteiras de pontos colapsam em pontos únicos. Nada consegue desachatar o plano: <i>S</i> não tem inversa.</p>
    `,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "Uma matriz singular achata o plano",
  },
  {
    kicker: '2.6', title: "A fatoração LU", sub: "a eliminação, guardada para reutilizar",
    body: `
      <p class="lede">O escalonamento sem trocas escreve <i>A</i> como <i>LU</i>: <i>U</i> é a forma escalonada, triangular superior, e <i>L</i> é triangular inferior com 1 em toda a diagonal, guardando os multiplicadores que a eliminação usou.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>Aqui a eliminação subtraiu ${M.LL[1][0]} × a linha 1 da linha 2, e esse ${M.LL[1][0]} está em <i>L</i>. Como transformações, <i>A</i> = <i>LU</i> significa que <i>U</i> age primeiro (um estiramento e um cisalhamento ao longo do eixo <i>x</i>), depois <i>L</i> (um cisalhamento ao longo do eixo <i>y</i>), como a figura mostra.</p>
      <p>Para resolver ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} com ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}, resolva dois sistemas triangulares, cada um por substituição:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>Confira: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. Para que se dar a esse trabalho? Fatorar uma matriz <i>n</i> × <i>n</i> custa cerca de ${tex.inline(String.raw`\tfrac23 n^3`)} operações aritméticas, uma única vez; cada novo <b>b</b> custa então só cerca de ${tex.inline('2n^2')}. Um software de engenharia que resolve o mesmo sistema para milhares de lados direitos (cargas sobre uma ponte, entradas de um circuito) fatora uma vez e reutiliza <i>L</i> e <i>U</i>.</p>
    `,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "Primeiro U, depois L: juntas, A",
  },
  {
    kicker: '2.7', title: "Matrizes na computação gráfica", sub: "mais uma coordenada, e os movimentos viram produtos",
    body: `
      <p class="lede">Uma matriz 2 × 2 pode girar, refletir, cisalhar e esticar, mas nunca deslocar: ela sempre fixa a origem. A computação gráfica também precisa de deslocamentos, então dá a cada ponto uma terceira coordenada, 1. Nessas <b>coordenadas homogêneas</b>, (<i>x</i>, <i>y</i>) é ${tex.inline(String.raw`(x, y, 1)`)}, e um deslocamento de (<i>h</i>, <i>k</i>) é uma matriz:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>Agora todo movimento é uma matriz 3 × 3, e uma sequência de movimentos é um só produto. Para girar a bandeira ${M.HDEG}° em torno do ponto (${M.HC.join(', ')}) em vez da origem: desloque (${M.HC.join(', ')}) até a origem, gire e desloque de volta. Lendo da direita para a esquerda,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>Confira um canto: o canto da bandeira em (3, 1) vai para ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}, um quarto de volta em torno de (2, 1).</p>
      <p>Os gráficos 3D usam matrizes 4 × 4 do mesmo modo, com uma quarta coordenada; chips gráficos multiplicam milhões de pontos por elas a cada quadro. As figuras deste livro são desenhadas assim.</p>
    `,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "Uma rotação em torno de um ponto, como um único produto 3 × 3",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "O papel quadriculado, levado pela matriz do momento. As linhas continuam retas, paralelas e igualmente espaçadas; a origem fica parada.", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "As imagens de e₁ (vermelho) e e₂ (azul): a primeira e a segunda coluna da matriz.", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["coluna 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["coluna 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "A malha levada por A = [[2, −1], [1, 1]], crescendo a partir de I e voltando.", facts: s => [["matriz agora", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "u = ⟨1, 1⟩, v = ⟨1, −1⟩ e u + v = ⟨2, 0⟩ antes de A agir.", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "A imagem de u: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "A imagem de v: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "A imagem de u + v. É a diagonal do paralelogramo sobre Au e Av: A(u + v) = Au + Av.", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "T(e₁) em vermelho e T(e₂) em azul: leia-os como as colunas.", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: primeiro o cisalhamento (B), depois a rotação (A). Leia um produto da direita para a esquerda.", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "As colunas do produto até aqui.", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["matriz agora", mstr(A)]]; } },
  pBA: { text: "BA: primeiro a rotação (A), depois o cisalhamento (B). Uma matriz diferente, portanto um lugar diferente.", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "As colunas do produto até aqui.", facts: s => [["matriz agora", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "O papel sob A = [[2, 1], [1, 1]], e depois sob A⁻¹ = [[1, −1], [−1, 2]], que o traz de volta.", facts: s => [["matriz agora", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "As colunas da matriz do momento.", facts: s => [["matriz agora", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ é o único vetor com Ax = b = ⟨3, 2⟩; A⁻¹ o encontra a partir de b.", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "Uma malha de pontos 5 × 5, levada por S = [[1, 2], [½, 1]]. Todos caem sobre a reta que passa por ⟨2, 1⟩.", facts: s => [["matriz agora", cur('imt', s, M.imtAt)], ["det agora", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "Os múltiplos de ⟨−2, 1⟩. S leva cada um deles a 0: ⟨−2 + 2, −1 + 1⟩.", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "A reta dos múltiplos de ⟨2, 1⟩, onde cai toda saída de S. Os vetores fora dela nunca são alcançados.", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "O papel passando por U e depois por L. O produto delas é A = [[2, 1], [4, 5]].", facts: s => [["matriz agora", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "As colunas da matriz do momento; no fim, as colunas de A, ⟨2, 4⟩ e ⟨1, 5⟩.", facts: s => [["matriz agora", cur('lu', s, M.luAt)]] },
  hFlag: { text: "A bandeira, girada em torno de (2, 1) pela única matriz 3 × 3 T(2, 1) R T(−2, −1).", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "O ponto em torno do qual se gira. Ele fica onde está: deslocado até 0, girado (0 continua 0), deslocado de volta.", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "A origem. Uma matriz 2 × 2 só pode girar em torno dela; as coordenadas homogêneas giram em torno de qualquer ponto.", facts: () => [["(0, 0) vai para", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};

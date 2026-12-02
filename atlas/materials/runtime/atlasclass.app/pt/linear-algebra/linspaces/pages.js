// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Espaços vetoriais", sub: "espaço gerado, base e dimensão",
    body: `
      <p class="lede">Tome dois vetores no espaço, ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} e ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)}, e forme todas as combinações ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)}. As combinações preenchem um plano pela origem, ${tex.inline("x_1 - 2x_2 + x_3 = 0")}. Na figura os coeficientes passeiam, e a seta vermelha nunca sai do plano.</p>
      <p>Esse plano é um <b>espaço vetorial</b> por si só: some dois de seus vetores, ou multiplique um por um escalar, e você continua no plano. Ele é um <b>subespaço</b> de ${tex.inline('\\mathbb{R}^3')}, com <b>a</b> e <b>b</b> como <b>base</b>, dois vetores que o geram sem nenhum a mais. Portanto sua <b>dimensão</b> é 2.</p>
      <p>Este capítulo torna essas palavras exatas e encontra os dois subespaços que toda matriz carrega: os vetores que ela leva a zero e os vetores que ela alcança. Suas dimensões sempre somam o número de colunas.</p>
    `,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "Todo s·a + t·b está em um só plano",
  },
  {
    kicker: '4.1', title: "Espaços vetoriais e subespaços", sub: "fechados para somas e múltiplos",
    body: `
      <p class="lede">Um <b>espaço vetorial</b> é um conjunto <i>V</i> de objetos que se podem somar e multiplicar por escalares, seguindo dez regras (axiomas): somas e múltiplos permanecem em <i>V</i>; a adição é comutativa e associativa; existe um vetor nulo e todo <b>u</b> tem um oposto; e a multiplicação por escalar distribui e se comporta como com os números. ${tex.inline('\\mathbb{R}^n')} é o modelo, mas os objetos podem ser qualquer coisa que siga as regras: polinômios de grau no máximo <i>n</i> (${tex.inline('\\mathbb{P}_n')}), matrizes <i>m</i> × <i>n</i>, funções contínuas em um intervalo.</p>
      <p>Um <b>subespaço</b> de <i>V</i> é um subconjunto <i>H</i> com três propriedades:</p>
      <ul>
        <li>o vetor nulo de <i>V</i> está em <i>H</i>;</li>
        <li><i>H</i> é fechado para a adição: <b>u</b>, <b>v</b> em <i>H</i> implica que <b>u</b> + <b>v</b> está em <i>H</i>;</li>
        <li><i>H</i> é fechado para a multiplicação por escalar: <b>u</b> em <i>H</i> implica que <i>c</i><b>u</b> está em <i>H</i> para todo escalar <i>c</i>.</li>
      </ul>
      <p>A figura testa duas retas em ${tex.inline('\\mathbb{R}^2')}. Em ${tex.inline("y = x/2")}, que passa pela origem, a soma de dois pontos cai de volta na reta. Em ${tex.inline("y = x/2 + 1")} isso nunca acontece: a soma cai em ${tex.inline("y = x/2 + 2")}. Essa reta também não passa pela origem, o que por si só já a desqualifica.</p>
      <p>O exemplo principal: para quaisquer ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} em <i>V</i>, o <b>espaço gerado</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} é um subespaço, pois uma soma ou um múltiplo de combinações lineares é outra combinação linear. Os únicos subespaços de ${tex.inline('\\mathbb{R}^2')} são a origem sozinha, as retas pela origem e o próprio ${tex.inline('\\mathbb{R}^2')}.</p>
    `,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "Somas ficam sobre uma reta por 0 e saem de uma que não passa por ele",
  },
  {
    kicker: '4.2', title: "Espaços nulos e espaços coluna", sub: "o que uma matriz anula e o que ela alcança",
    body: `
      <p class="lede">Uma matriz <i>A</i> de ordem <i>m</i> × <i>n</i> carrega dois subespaços. O <b>espaço nulo</b> ${tex.inline("\\operatorname{Nul} A")} é o conjunto das soluções de ${tex.inline("A\\mathbf{x} = \\mathbf{0}")}, um subespaço de ${tex.inline('\\mathbb{R}^n')}. O <b>espaço coluna</b> ${tex.inline("\\operatorname{Col} A")} é o espaço gerado pelas colunas, o conjunto de todos os <b>b</b> para os quais ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} tem solução, um subespaço de ${tex.inline('\\mathbb{R}^m')}.</p>
      <p>Tome ${tex.inline(String.raw`A = ${mt(A)}`)}, cuja terceira coluna é a soma das duas primeiras. O escalonamento dá</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>portanto ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")} com ${tex.inline('x_3')} livre, e ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: a reta vermelha. Os pivôs estão nas colunas 1 e 2, então essas colunas de <i>A</i> geram ${tex.inline("\\operatorname{Col} A")}: o plano azul ${tex.inline("x_3 = x_1 + x_2")}.</p>
      <p>Na figura, um ponto <b>x</b> percorre todo o espaço, e <i>A</i><b>x</b> (desenhado na metade da escala) o segue, sem nunca sair do plano. Um vetor <b>b</b> fora do plano, como ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, torna ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} incompatível.</p>
      <p>As mesmas palavras servem para qualquer <b>transformação linear</b> <i>T</i>: seu <b>núcleo</b> é tudo o que é levado a <b>0</b>, e sua <b>imagem</b> é tudo o que ela alcança. Para ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")}, são Nul <i>A</i> e Col <i>A</i>. Como esta <i>A</i> é igual à sua transposta, a reta vermelha é, por acaso, perpendicular ao plano; o capítulo 6 explica por quê.</p>
    `,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A é uma reta, Col A um plano",
  },
  {
    kicker: '4.3', title: "Bases", sub: "vetores suficientes para gerar, nenhum a mais",
    body: `
      <p class="lede">Uma <b>base</b> de um subespaço <i>H</i> é um conjunto de vetores linearmente independente que gera <i>H</i>. Vetores de menos não conseguem gerar; vetores demais não conseguem ser independentes. Uma base é o ponto de equilíbrio.</p>
      <p>A <b>base canônica</b> de ${tex.inline('\\mathbb{R}^n')} são as colunas ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} da identidade. Mas quaisquer <i>n</i> vetores independentes em ${tex.inline('\\mathbb{R}^n')} também formam uma base (o teorema da matriz invertível de novo). A figura transforma a malha quadrada de ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} na malha inclinada de ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} e ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)}. Eles são independentes, já que ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, portanto sua malha ainda cobre o plano inteiro.</p>
      <p><b>O teorema do conjunto gerador.</b> Se um vetor de um conjunto gerador é combinação dos outros, removê-lo não altera o espaço gerado. Continue removendo e sobra uma base. Para a matriz da seção 4.2, coluna 3 = coluna 1 + coluna 2, portanto</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>Em geral, <b>as colunas pivô de <i>A</i> formam uma base de Col <i>A</i></b>. Tome-as da própria <i>A</i>, não da forma escalonada: as operações com linhas preservam as relações de dependência entre as colunas, mas mudam o espaço coluna.</p>
      <p>Para Nul <i>A</i>, resolver ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} em forma paramétrica dá um vetor por variável livre, e esses vetores são automaticamente independentes: uma base.</p>
    `,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "A malha de uma base ainda cobre o plano",
  },
  {
    kicker: '4.4', title: "Sistemas de coordenadas", sub: "o mesmo vetor, em outras palavras",
    body: `
      <p class="lede">Se ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)} é uma base de <i>V</i>, todo <b>x</b> em <i>V</i> é ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} para exatamente uma lista de coeficientes (duas listas diferentes dariam uma relação de dependência entre os <b>b</b>). Esses coeficientes são as <b>coordenadas de x em relação a</b> ${tex.inline('\\mathcal{B}')}:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>A figura percorre o caminho com a base da seção 4.3: ${M.XC[0]} passos de ${tex.inline('\\mathbf{b}_1')}, depois ${M.XC[1]} de ${tex.inline('\\mathbf{b}_2')}, chega a</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>portanto ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)}, enquanto as coordenadas canônicas do mesmo ponto são ${tex.inline(String.raw`${cv(M.XV)}`)}. Na malha de b, <b>x</b> fica num cruzamento: 3 linhas para o lado, 2 linhas para cima.</p>
      <p>A <b>matriz de mudança de coordenadas</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} converte coordenadas em ${tex.inline('\\mathcal{B}')} em coordenadas canônicas, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}. Para voltar, precisa de sua inversa:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>As coordenadas fazem qualquer espaço de dimensão <i>n</i> parecer com ${tex.inline('\\mathbb{R}^n')}. Em ${tex.inline('\\mathbb{P}_2')} com a base ${tex.inline("\\{1, t, t^2\\}")}, o polinômio ${tex.inline("3 - t + 4t^2")} tem coordenadas ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)}, e somar polinômios é somar seus vetores de coordenadas. A aplicação ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} é um <b>isomorfismo</b>: injetora, sobrejetora e linear.</p>
    `,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: coordenadas ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "Dimensão e posto", sub: "posto + nulidade = número de colunas",
    body: `
      <p class="lede">Toda base de um espaço vetorial <i>V</i> tem o mesmo número de vetores (um conjunto com mais vetores do que uma base precisa ser dependente). Esse número é a <b>dimensão</b> de <i>V</i>: ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}, um plano pela origem tem dimensão 2, e ${tex.inline('\\{\\mathbf{0}\\}')} tem dimensão 0.</p>
      <p>Para uma matriz, o <b>posto</b> é ${tex.inline("\\dim \\operatorname{Col} A")}, o número de colunas pivô, e a <b>nulidade</b> é ${tex.inline("\\dim \\operatorname{Nul} A")}, o número de variáveis livres. Toda coluna é de um tipo ou do outro, portanto, para uma matriz <i>m</i> × <i>n</i>:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>Este é o <b>teorema do posto</b> (também chamado posto–nulidade). Para a matriz da seção 4.2, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}. A figura aplica <i>A</i> a uma malha de ${M.LATTICE.length} pontos que preenchem um cubo. O espaço é esmagado: a malha inteira cai no espaço coluna, de dimensão 2, e os pontos vermelhos da reta nula caem na origem. Perde-se uma dimensão, e ela é exatamente o espaço nulo.</p>
      <p>O posto também conta as <b>linhas</b> independentes: ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}, já que as linhas não nulas de uma forma escalonada são uma base do espaço linha e há uma por pivô. Assim, ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}.</p>
      <p>Dois usos rápidos. Uma matriz 5 × 7 tem posto no máximo 5, então seu espaço nulo tem dimensão pelo menos 2: ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} tem soluções não triviais. E uma matriz <i>n</i> × <i>n</i> é invertível exatamente quando seu posto é <i>n</i>, ou seu espaço nulo é ${tex.inline('\\{\\mathbf{0}\\}')}: mais duas entradas para o teorema da matriz invertível.</p>
    `,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "Todo o R³ cai sobre um plano: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "O plano pela origem gerado por a e b: todo ponto satisfaz x₁ − 2x₂ + x₃ = 0. Sua normal é a × b = ⟨2, −4, 2⟩.", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ e b = ⟨0, 1, 2⟩. Nenhum é múltiplo do outro, então são independentes: uma base do plano.", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "A combinação s·a + t·b com coeficientes que passeiam. Sejam quais forem s e t, ela satisfaz x₁ − 2x₂ + x₃ = 0.", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, os múltiplos de ⟨2, 1⟩: uma reta pela origem, portanto um subespaço.", facts: () => [["contém 0", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: a mesma direção, deslocada para cima. Não passa pela origem, portanto não é um subespaço.", facts: () => [["contém 0", 'no'], ['closed', 'no']] },
  sSums: { text: "Dois pontos em cada reta e suas somas. Em y = x/2 a soma fica na reta; em y = x/2 + 1 os deslocamentos se somam, e a soma cai em y = x/2 + 2.", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["soma na reta deslocada", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A, gerado pelas colunas pivô ⟨1, 0, 1⟩ e ⟨0, 1, 1⟩: o plano x₃ = x₁ + x₂. Ax = b é compatível exatamente para b sobre ele.", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["dimensão (posto)", `${M.RANK}`]] },
  nNul: { text: "Nul A, as soluções de Ax = 0: todo múltiplo de ⟨−1, −1, 1⟩. O ponto vermelho desliza ao longo dele, e A leva cada ponto dele a 0.", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["dimensão (nulidade)", `${M.NULLITY}`]]; } },
  nX: { text: "Um ponto x percorrendo todo o espaço (preto) e Ax na metade da escala (azul). Ax fica sobre o plano x₃ = x₁ + x₂.", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["x₃ − x₁ − x₂ de Ax", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "As retas c₁ = constante e c₂ = constante para a base do momento. Uma base de R² sempre dá uma malha que cobre o plano.", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "Os vetores da base, levados de e₁, e₂ a b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩.", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "A malha da base {b₁, b₂}. Seus cruzamentos são os pontos com coordenadas inteiras em B.", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ e b₂ = ⟨−1, 1⟩, os passos do percurso.", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "O percurso de 0 até x: 3 passos de b₁ (vermelho) e depois 2 de b₂ (azul). As quantidades de passos são [x]_B.", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "x = ⟨4, 5⟩ em coordenadas canônicas; [x]_B = ⟨3, 2⟩. Um ponto, duas descrições.", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A, o plano x₃ = x₁ + x₂. Sua dimensão, 2, é o posto de A.", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "Os 27 pontos com coordenadas −1, 0 ou 1, levados por A (desenhados a ¾ da escala). Com toda a intensidade, todos ficam sobre Col A.", facts: s => { const X = M.rankAt(P('rank', s)); return [["fora do plano", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "A reta nula por ⟨−1, −1, 1⟩. Seus pontos, ±⟨−1, −1, 1⟩ (vermelho), caem em 0: a dimensão que A perde, a nulidade.", facts: () => [['nullity', `${M.NULLITY}`], ["posto + nulidade", `${M.RANK + M.NULLITY}`]] },
};

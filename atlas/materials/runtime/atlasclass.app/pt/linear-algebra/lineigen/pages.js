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
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Autovalores e autovetores", sub: "as direções que uma matriz apenas estica",
    body: `
      <p class="lede">Faça um vetor <b>x</b> dar uma volta completa na circunferência unitária e observe ${tex.inline(String.raw`A\mathbf{x}`)} para ${tex.inline(String.raw`A = ${mt(A)}`)}. A imagem percorre uma elipse e quase sempre aponta numa direção diferente da de <b>x</b>: a matriz a gira.</p>
      <p>Quase sempre. Ao longo de ${tex.inline(String.raw`\langle 1, 1\rangle`)}, ${tex.inline(String.raw`A\mathbf{x}`)} aponta no mesmo sentido que <b>x</b>, com cinco vezes o comprimento; ao longo de ${tex.inline(String.raw`\langle 1, -2\rangle`)}, com o dobro. Essas direções são os <b>autovetores</b> da matriz (do alemão <i>eigen</i>, “próprio”), e 5 e 2 são seus <b>autovalores</b>.</p>
      <p>Nessas direções uma matriz complicada age como uma simples multiplicação por um número. Isso facilita as potências, e por isso os autovalores decidem onde terminam os processos repetidos: populações, vibrações, o tempo, a classificação de páginas da web.</p>
    `,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax só se alinha com x sobre as retas azuis",
  },
  {
    kicker: '5.1', title: "Autovetores e autovalores", sub: "Ax = λx",
    body: `
      <p class="lede">Um <b>autovetor</b> de uma matriz <i>A</i> de ordem <i>n</i> × <i>n</i> é um vetor <b>x</b> <b>não nulo</b> com ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} para algum escalar λ, que é então um <b>autovalor</b> de <i>A</i>. (O vetor nulo fica de fora, pois ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} para todo λ.)</p>
      <p>Verificar é uma só multiplicação:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>Achar os autovetores para um λ conhecido é resolver ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}. Para λ = 5, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, cujas linhas dizem ambas ${tex.inline("x_1 = x_2")}. As soluções formam o espaço nulo de ${tex.inline("A - \\lambda I")}, um subespaço chamado <b>autoespaço</b> de λ: aqui, a reta que passa por ${tex.inline(String.raw`\langle 1, 1\rangle`)}.</p>
      <p>A figura leva doze vetores de <b>x</b> até <i>A</i><b>x</b>. Dez deles giram ao crescer; os quatro sobre as retas azuis apenas se esticam. E λ = 0 é autovalor exatamente quando ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} tem solução não nula, isto é, quando <i>A</i> não é invertível.</p>
      <p>Autovetores de autovalores diferentes são sempre linearmente independentes. Para uma matriz <b>triangular</b>, os autovalores são as entradas da diagonal.</p>
    `,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "A maioria dos vetores gira; os autovetores apenas se esticam",
  },
  {
    kicker: '5.2', title: "A equação característica", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ é um autovalor exatamente quando ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} tem solução não nula, o que acontece exatamente quando ${tex.inline("A - \\lambda I")} não é invertível:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>Esta é a <b>equação característica</b>. Para a nossa matriz,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>portanto os autovalores são ${M.L2} e ${M.L1}. A figura desliza λ de 0 até ${M.LMAX}. À esquerda, as colunas de ${tex.inline("A - \\lambda I")} geram um paralelogramo de área com sinal ${tex.inline('p(\\lambda)')}; à direita, o gráfico de ${tex.inline('p(\\lambda)')}. Em λ = ${M.L2} e λ = ${M.L1} o paralelogramo colapsa num segmento e o gráfico cruza o zero.</p>
      <p>Para uma matriz 2 × 2, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, em que o <b>traço</b> tr <i>A</i> é a soma da diagonal: os autovalores somam o traço (${M.L2} + ${M.L1} = ${M.TR}) e multiplicam-se no determinante (${M.L2} × ${M.L1} = ${M.DET}). Uma matriz <i>n</i> × <i>n</i> tem um polinômio de grau <i>n</i>, portanto no máximo <i>n</i> autovalores; uma raiz que se repete conta com sua <b>multiplicidade</b>.</p>
      <p>Duas matrizes são <b>semelhantes</b> se ${tex.inline("B = P^{-1}AP")} para alguma <i>P</i> invertível. Matrizes semelhantes têm o mesmo polinômio característico e, portanto, os mesmos autovalores.</p>
    `,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "A área det(A − λI) é 0 em λ = 2 e λ = 5",
  },
  {
    kicker: '5.3', title: "Diagonalização", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">Se uma matriz <i>n</i> × <i>n</i> tem <i>n</i> autovetores independentes, coloque-os nas colunas de <i>P</i> e os autovalores, na mesma ordem, na diagonal de <i>D</i>. Então ${tex.inline("AP = PD")}, coluna por coluna, e assim</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>Leia da direita para a esquerda: ${tex.inline('P^{-1}')} acha as coordenadas de um vetor na base de autovetores, <i>D</i> estica cada coordenada pelo seu autovalor, e <i>P</i> devolve o resultado às coordenadas canônicas. Na figura, a célula sobre ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} e ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} é esticada ${M.L1} vezes numa direção e ${M.L2} vezes na outra, e nunca é cisalhada: na base de autovetores, <i>A</i> é diagonal.</p>
      <p>O ganho está nas potências. ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}, e em geral</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>de modo que ${tex.inline('A^{10}')} custa dois produtos de matrizes em vez de nove. Uma matriz <i>n</i> × <i>n</i> com <i>n</i> autovalores distintos é sempre diagonalizável. Uma com autovalores repetidos pode não ser: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} tem λ = 1 duas vezes, mas só um autovetor independente, portanto não pode ser diagonalizada.</p>
    `,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "Na base de autovetores, A apenas estica: por 5 e por 2",
  },
  {
    kicker: '5.4', title: "Autovalores complexos", sub: "uma rotação disfarçada",
    body: `
      <p class="lede">Uma rotação do plano não deixa nenhuma direção inalterada, e por isso não tem autovetores reais. Em vez disso, sua equação característica tem raízes complexas. O caso típico é</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>pois ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, que é 0 quando ${tex.inline(String.raw`a - \lambda = \pm bi`)}. Escreva ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} e φ para o ângulo do ponto (<i>a</i>, <i>b</i>): então <i>C</i> é uma rotação de φ seguida de uma mudança de escala por <i>r</i>.</p>
      <p>A figura toma ${tex.inline(String.raw`C = ${mt(M.C)}`)}, com ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} e ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}. Partindo de ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}, cada passo gira ${M.CPHI.toFixed(0)}° e encolhe por ${M.CR.toFixed(3)}: os pontos descrevem uma espiral até a origem. Após ${M.STEPS} passos o comprimento é ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}.</p>
      <p>Esse é o quadro geral de uma matriz real 2 × 2 com autovalores complexos: numa base adequada, ela é uma rotação com mudança de escala. Com ${tex.inline("|\\lambda| < 1")} suas potências espiralam para dentro, com ${tex.inline("|\\lambda| > 1")} espiralam para fora, e com ${tex.inline("|\\lambda| = 1")} dão voltas para sempre numa curva fechada. Os autovalores complexos de uma matriz real vêm sempre em pares conjugados.</p>
    `,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "Gira 32°, encolhe para 0.943: uma espiral",
  },
  {
    kicker: '5.5', title: "Sistemas dinâmicos discretos", sub: "onde os passos repetidos se acomodam",
    body: `
      <p class="lede">Um <b>sistema dinâmico discreto</b> é ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}: o estado após cada passo é a matriz vezes o estado anterior. Se ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} numa base de autovetores, então</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>assim, a longo prazo vence o maior autovalor, e seu autovetor é a direção em que o sistema se acomoda.</p>
      <p>Uma <b>cadeia de Markov</b> é a versão probabilística. Digamos que um dia ensolarado seja seguido de sol com probabilidade 0.9, e um dia chuvoso, de sol com probabilidade 0.5 (números hipotéticos). Com o estado ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>Cada coluna de uma <b>matriz estocástica</b> como <i>P</i> é um vetor de probabilidades, portanto λ = 1 é sempre um autovalor. Seu autovetor, ajustado para somar 1, é o <b>estado estacionário</b>: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} dá ${tex.inline("0.1q_1 = 0.5q_2")}, de modo que ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}. O outro autovalor é ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}, então, partindo de um dia chuvoso, a distância até <b>q</b> encolhe por um fator 0.4 por dia: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. A longo prazo, 5 dias em cada 6 são ensolarados, seja qual for o dia de hoje.</p>
      <p>A classificação original de páginas da web do Google, o <b>PageRank</b> (Brin e Page, 1998), é o estado estacionário de uma cadeia de Markov: um navegante imaginário que costuma seguir um link aleatório da página atual e, de vez em quando, salta para uma página aleatória. O rank de uma página é a fração do tempo, a longo prazo, que o navegante passa nela.</p>
    `,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "A partir de um dia chuvoso, a previsão se acomoda em ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "A circunferência unitária (cinza) e sua imagem por A (vermelho): uma elipse. Seu eixo maior não está ao longo de nenhum dos autovetores.", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "As retas que passam por ⟨1, 1⟩ e ⟨1, −2⟩. Quando x está sobre uma delas, Ax também está.", facts: () => [["ao longo de ⟨1, 1⟩", "Ax = 5x"], ["ao longo de ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "x sobre a circunferência unitária (preto) e Ax (vermelho). O ângulo entre eles é 0 apenas nas direções dos autovetores.", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "Os autoespaços: Nul(A − 5I), a reta que passa por ⟨1, 1⟩, e Nul(A − 2I), a reta que passa por ⟨1, −2⟩.", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "Doze vetores unitários, a 30° uns dos outros, levados até parte do caminho para Av e de volta. Fora das retas dos autovetores, cada um gira.", facts: s => [["matriz agora", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "Quatro autovetores unitários, ±⟨1, 1⟩/√2 e ±⟨1, −2⟩/√5. Eles ficam sobre suas retas, esticados por 5 e por 2.", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "O paralelogramo sobre as colunas de A − λI = [[4 − λ, 1], [2, 3 − λ]]. Sua área com sinal é (4 − λ)(3 − λ) − 2.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). Suas raízes são os autovalores.", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "O ponto (λ, p(λ)), com as raízes marcadas em azul.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "As retas que passam por v₁ = ⟨1, 1⟩ e v₂ = ⟨1, −2⟩: as colunas de P.", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "A célula sobre ½v₁ e ½v₂ (cinza) e sua imagem pela matriz do momento (vermelho). Ela se estica ao longo das retas e nunca se cisalha.", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["estiramento ao longo de v₁", g(r1)], ["estiramento ao longo de v₂", g(r2)]]; } },
  dVecs: { text: "v₁ e v₂, pela metade, levados por A: Av₁ = 5v₁, Av₂ = 2v₂.", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "A órbita de x₀ = ⟨3, 0⟩ sob C = [[0.8, −0.5], [0.5, 0.8]]: uma espiral até a origem.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀. Cada passo multiplica seu comprimento por |λ| = √0.89 ≈ 0.943 e o gira cerca de 32°.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "Todo vetor de probabilidades ⟨ensolarado, chuvoso⟩, com entradas ≥ 0 que somam 1. P mantém o estado neste segmento.", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: o autovetor de P para λ = 1, ajustado para somar 1. Pq = q.", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (chuva hoje) e as previsões xₖ = Pᵏx₀ que se seguem.", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "A previsão de hoje xₖ. Sua distância até q é 0.4ᵏ vezes a do primeiro dia.", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["distância até q", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};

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
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ortogonalidade e mínimos quadrados", sub: "o ponto mais próximo é o perpendicular",
    body: `
      <p class="lede">Cinco medidas, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, e nenhuma reta passa por todas. Em forma matricial, o sistema para uma reta ${tex.inline("y = \\beta_0 + \\beta_1 x")} passando por todos os pontos não tem solução. Então qual é a <i>melhor</i> reta?</p>
      <p>A figura balança uma reta de tentativa pelo centro dos dados e desenha o que ela erra em cada ponto, os <b>resíduos</b>. A resposta padrão, os <b>mínimos quadrados</b>, escolhe a reta que torna mínima a soma dos quadrados dos resíduos: aqui ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, com erro quadrático total ${n(M.SSE)}.</p>
      <p>Por trás disso há um fato geométrico. O ponto de uma reta ou de um plano mais próximo de um ponto dado se encontra baixando uma <b>perpendicular</b>, e a álgebra linear sabe baixar perpendiculares em qualquer número de dimensões. Legendre publicou o método em 1805; Gauss o havia usado para prever onde reapareceria o planeta anão Ceres, que se perdera, e ele foi reencontrado no fim de 1801.</p>
    `,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "A reta de tentativa e o que ela erra",
  },
  {
    kicker: '6.1', title: "Produto interno, comprimento e ortogonalidade", sub: "u · v e o ângulo entre eles",
    body: `
      <p class="lede">O <b>produto interno</b> (produto escalar) de <b>u</b> e <b>v</b> em ${tex.inline('\\mathbb{R}^n')} é ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}. Ele dá o <b>comprimento</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, a <b>distância</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)} e o ângulo:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>Na figura, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} com ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, e <b>v</b>, de comprimento ${M.VLEN}, gira. O produto é positivo enquanto θ é agudo, zero num ângulo reto e negativo depois dele. <b>u</b> e <b>v</b> são <b>ortogonais</b> quando ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, como para ${tex.inline(String.raw`\langle -1, 3\rangle`)}: ${tex.inline('3(-1) + 1(3) = 0')}. Então vale o teorema de Pitágoras: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>Duas desigualdades decorrem da fórmula do ângulo: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (Cauchy–Schwarz) e ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (a desigualdade triangular).</p>
      <p>O conjunto de todos os vetores ortogonais a um subespaço <i>W</i> é o seu <b>complemento ortogonal</b> ${tex.inline('W^\\perp')}, também um subespaço; na figura, a reta cinza é o complemento de Span{<b>u</b>}. Cada equação de ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} diz que uma linha de <i>A</i> é ortogonal a <b>x</b>, portanto</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>É por isso que, no capítulo 4, a reta nula de uma matriz simétrica ficava perpendicular ao seu espaço coluna.</p>
    `,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v muda de sinal no ângulo reto",
  },
  {
    kicker: '6.2', title: "Projeção ortogonal sobre uma reta", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">Dado um <b>u</b> não nulo, qualquer <b>y</b> se decompõe em uma parte ao longo de <b>u</b> e uma parte ortogonal a ela: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. Exigir ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} dá o múltiplo:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>Para ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} e ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} e ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, portanto ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} e ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}. Confira: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. A distância de <b>y</b> à reta é ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}.</p>
      <p>Na figura, <b>y</b> passeia, e ŷ o acompanha ao longo da reta, de modo que o segmento tracejado <b>z</b> sempre a encontra em ângulo reto.</p>
      <p>As projeções são mais simples com uma <b>base ortogonal</b>, uma base cujos vetores são ortogonais dois a dois. Então os coeficientes de qualquer <b>y</b> saem direto de produtos internos, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, sem escalonamento. Se os vetores também têm comprimento 1, a base é <b>ortonormal</b>, e uma matriz <i>U</i> com colunas ortonormais tem ${tex.inline("U^TU = I")}: ela preserva comprimentos e ângulos, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}. Uma matriz quadrada assim é uma <b>matriz ortogonal</b>, com ${tex.inline("U^{-1} = U^T")}.</p>
    `,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ é onde cai a perpendicular baixada de y",
  },
  {
    kicker: '6.3', title: "Projeções ortogonais", sub: "a melhor aproximação em um subespaço",
    body: `
      <p class="lede">O mesmo vale para qualquer subespaço <i>W</i> com uma base ortogonal ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}: projete sobre cada vetor da base e some.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>O plano da figura é gerado por ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} e ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}, que são ortogonais (${tex.inline('-4 + 5 - 1 = 0')}). Para ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>e <b>z</b> é ortogonal tanto a ${tex.inline('\\mathbf{u}_1')} quanto a ${tex.inline('\\mathbf{u}_2')}, portanto ao plano inteiro.</p>
      <p><b>O teorema da melhor aproximação.</b> ŷ é o ponto de <i>W</i> mais próximo de <b>y</b>: ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} para todo outro <b>v</b> em <i>W</i>. A razão é Pitágoras: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, uma soma de duas partes ortogonais, de modo que o comprimento ao quadrado é a soma dos delas. Aqui a distância de <b>y</b> ao plano é ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}.</p>
      <p>Com uma base ortonormal como as colunas de <i>U</i>, a fórmula se torna ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}.</p>
    `,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, sua sombra ŷ no plano e z em pé, na vertical",
  },
  {
    kicker: '6.4', title: "O processo de Gram–Schmidt", sub: "tornar uma base ortogonal",
    body: `
      <p class="lede">Qualquer base pode ser tornada ortogonal: guarde o primeiro vetor e, de cada vetor seguinte, subtraia sua projeção sobre os já construídos. Para ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} e ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>Confira: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. Na figura, ${tex.inline('\\mathbf{x}_2')} projeta sua sombra sobre ${tex.inline('\\mathbf{x}_1')} e fica em pé em ângulo reto. O espaço gerado nunca muda: ${tex.inline('\\mathbf{v}_2')} é uma combinação de ${tex.inline('\\mathbf{x}_1')} e ${tex.inline('\\mathbf{x}_2')}.</p>
      <p>Com mais vetores, cada novo ${tex.inline('\\mathbf{v}_k')} subtrai sua projeção sobre todo ${tex.inline('\\mathbf{v}_j')} anterior. Dividir cada um pelo seu comprimento dá uma base ortonormal: aqui ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} e ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}.</p>
      <p><b>Fatoração QR.</b> Registrar o processo em forma de matrizes dá ${tex.inline("A = QR")}, com as colunas de <i>Q</i> ortonormais e <i>R</i> triangular superior, ${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>Os computadores usam a QR para resolver problemas de mínimos quadrados e para achar autovalores.</p>
    `,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ perde sua sombra sobre x₁ e fica em ângulo reto",
  },
  {
    kicker: '6.5', title: "Mínimos quadrados", sub: "as equações normais A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">Quando ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} não tem solução, o melhor que se pode fazer é um ${tex.inline('\\hat{\\mathbf{x}}')} que deixe ${tex.inline('A\\hat{\\mathbf{x}}')} o mais próximo possível de <b>b</b>: uma <b>solução de mínimos quadrados</b>. ${tex.inline('A\\hat{\\mathbf{x}}')} varre Col <i>A</i>, de modo que, pela seção 6.3, o mais próximo é a projeção de <b>b</b>, e o erro ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} é ortogonal a toda coluna de <i>A</i>. Isso diz ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>Estas são as <b>equações normais</b>. Para uma reta ${tex.inline("y = \\beta_0 + \\beta_1x")} pelos dados (hipotéticos) da abertura, <i>A</i> tem uma coluna de 1 e uma coluna com os valores de <i>x</i>:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>Resolver ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} dá ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}: a reta ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}. Seus resíduos são −0.4, 0.8, −1, 1.2 e −0.6; seus quadrados somam ${n(M.SSE)}.</p>
      <p>A figura desenha cada resíduo ao quadrado como um quadrado de verdade. Conforme a reta de tentativa oscila, a área total cresce de um lado e do outro da reta azul e é a menor sobre ela. As mesmas equações normais ajustam parábolas, planos e qualquer modelo que seja linear nos seus coeficientes desconhecidos.</p>
    `,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "Os quadrados são menores sobre a reta de mínimos quadrados",
  },
  {
    kicker: '6.6', title: "Matrizes simétricas e a SVD", sub: "toda matriz: uma rotação, um estiramento e uma rotação",
    body: `
      <p class="lede">Uma matriz <b>simétrica</b> (${tex.inline("A^T = A")}) tem os melhores autovetores possíveis. <b>O teorema espectral</b>: seus autovalores são reais, autovetores de autovalores diferentes são ortogonais, e ela pode ser escrita ${tex.inline("A = PDP^T")} com <i>P</i> ortogonal. Ela estica o espaço ao longo de eixos perpendiculares.</p>
      <p>Qualquer matriz, quadrada ou não, recebe o mesmo tratamento por meio da matriz simétrica ${tex.inline('A^TA')}. Para ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p>Os <b>valores singulares</b> são as raízes quadradas, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} e ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}. Os ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} perpendiculares caem em vetores perpendiculares ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)}, com ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} e ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}: os eixos da elipse da figura. Essa é a <b>decomposição em valores singulares</b>:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>Leia da direita para a esquerda: ${tex.inline('V^T')} gira, Σ estica ao longo dos eixos, <i>U</i> gira de novo. Toda matriz <i>m</i> × <i>n</i> tem uma SVD. Guardar apenas os maiores valores singulares dá a melhor aproximação de posto baixo de uma matriz, que é como a SVD comprime imagens e encontra as direções principais nos dados (análise de componentes principais).</p>
    `,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "v₁ e v₂, perpendiculares na circunferência, caem nos eixos da elipse",
  },
];

export const PLATES = {
  oData: { text: "Cinco pontos, dados hipotéticos. Uma reta por todos eles resolveria um sistema incompatível.", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "Uma reta de tentativa por (2, 3), com sua inclinação oscilando em torno de 0.8, a inclinação de mínimos quadrados.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["soma dos quadrados", g(M.sse(b0, b1))]]; } },
  oRes: { text: "Os resíduos, yᵢ − ŷᵢ. Os mínimos quadrados minimizam a soma dos quadrados deles, 3.6 no melhor caso.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["soma dos quadrados", g(M.sse(b0, b1))], ["mínimo possível", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: todo v com u · v = 0, a reta que passa por ⟨−1, 3⟩.", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩.", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v, de comprimento 2, girando. u · v = ‖u‖‖v‖cos θ: positivo para θ agudo, 0 em 90°, negativo além.", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "A reta L gerada por u = ⟨2, 1⟩.", facts: () => [["u · u", '5']] },
  pY: { text: "y, passeando em torno de ⟨1, 3⟩.", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: o ponto de L mais próximo de y.", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, a parte de y ortogonal a L. Seu comprimento é a distância de y a L.", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "O plano W gerado pelos vetores ortogonais u₁ = ⟨2, 5, −1⟩ e u₂ = ⟨−2, 1, 1⟩ (desenhados encurtados).", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y, subindo e descendo por ⟨1, 2, 3⟩ perpendicularmente ao plano. Sua sombra ŷ fica parada.", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, o ponto de W mais próximo de y.", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, ortogonal a u₁ e a u₂. Em y = ⟨1, 2, 3⟩ ele é ⟨1.4, 0, 2.8⟩, de comprimento √9.8.", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, mantido como v₁, e a reta que ele gera.", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, a cerca de 37° de x₁.", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "A projeção de x₂ sobre x₁: (4/5)x₁ = ⟨1.6, 0.8⟩.", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ menos (parte de) sua sombra. Com ela toda removida, v₂ = ⟨−0.6, 1.2⟩, ortogonal a v₁.", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "Os cinco pontos de dados.", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, a partir de A<sup>T</sup>Aβ = A<sup>T</sup>y.", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["soma dos quadrados", g(M.SSE)]] },
  lTrial: { text: "Uma reta de tentativa por (2, 3).", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "Cada resíduo desenhado como um quadrado. A área total deles é a soma dos resíduos ao quadrado.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["área total", g(M.sse(b0, b1))], ["mínimo possível", g(M.SSE)]]; } },
  vCircle: { text: "A circunferência unitária (cinza) e sua imagem (vermelho) pela matriz do momento, de I até A = [[3, 0], [4, 5]].", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "As imagens de v₁ = ⟨1, 1⟩/√2 e v₂ = ⟨1, −1⟩/√2. Com toda a intensidade, elas são σ₁u₁ e σ₂u₂: perpendiculares, os eixos da elipse.", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};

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
    kicker: "Capítulo 6", title: "Ortogonalidad y mínimos cuadrados", sub: "el punto más cercano es el perpendicular",
    body: `
      <p class="lede">Cinco mediciones, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, y ninguna recta pasa por todas. En forma matricial, el sistema para una recta ${tex.inline("y = \\beta_0 + \\beta_1 x")} que pase por todos los puntos no tiene solución. Entonces, ¿cuál es la <i>mejor</i> recta?</p>
      <p>La figura hace girar una recta de prueba por el centro de los datos y dibuja lo que se le escapa en cada punto, los <b>residuos</b>. La respuesta estándar, los <b>mínimos cuadrados</b>, elige la recta que hace mínima la suma de los residuos al cuadrado: aquí ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, con un error cuadrático total de ${n(M.SSE)}.</p>
      <p>Detrás hay un hecho geométrico. El punto de una recta o de un plano más cercano a un punto dado se encuentra trazando una <b>perpendicular</b>, y el álgebra lineal puede trazar perpendiculares en cualquier número de dimensiones. Legendre publicó el método en 1805; Gauss lo había usado para predecir dónde reaparecería el planeta enano perdido Ceres, y fue hallado de nuevo a finales de 1801.</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "La recta de prueba y lo que se le escapa",
  },
  {
    kicker: '6.1', title: "Producto interno, longitud y ortogonalidad", sub: "u · v y el ángulo entre ellos",
    body: `
      <p class="lede">El <b>producto interno</b> (producto punto) de <b>u</b> y <b>v</b> en ${tex.inline('\\mathbb{R}^n')} es ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}. Da la <b>longitud</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, la <b>distancia</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)} y el ángulo:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>En la figura, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} con ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, y <b>v</b>, de longitud ${M.VLEN}, da vueltas. El producto es positivo mientras θ es agudo, cero en un ángulo recto y negativo después. <b>u</b> y <b>v</b> son <b>ortogonales</b> cuando ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, como para ${tex.inline(String.raw`\langle -1, 3\rangle`)}: ${tex.inline('3(-1) + 1(3) = 0')}. Entonces se cumple el teorema de Pitágoras: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>De la fórmula del ángulo se siguen dos desigualdades: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (Cauchy–Schwarz) y ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (la desigualdad del triángulo).</p>
      <p>El conjunto de todos los vectores ortogonales a un subespacio <i>W</i> es su <b>complemento ortogonal</b> ${tex.inline('W^\\perp')}, que también es un subespacio; en la figura, la recta gris es el complemento de Span{<b>u</b>}. Cada ecuación de ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} dice que un renglón de <i>A</i> es ortogonal a <b>x</b>, así que</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>Por eso, en el capítulo 4, la recta nula de una matriz simétrica quedaba perpendicular a su espacio columna.</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v cambia de signo en el ángulo recto",
  },
  {
    kicker: '6.2', title: "Proyección ortogonal sobre una recta", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">Dado un <b>u</b> distinto de cero, cualquier <b>y</b> se descompone en una parte a lo largo de <b>u</b> y otra ortogonal a él: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. Exigir que ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} da el múltiplo:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>Para ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} y ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} y ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, así que ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} y ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}. Comprobación: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. La distancia de <b>y</b> a la recta es ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}.</p>
      <p>En la figura <b>y</b> se mueve, y ŷ lo sigue a lo largo de la recta de modo que la <b>z</b> punteada siempre la corta en ángulo recto.</p>
      <p>Las proyecciones son más sencillas con una <b>base ortogonal</b>, una base cuyos vectores son ortogonales entre sí dos a dos. Entonces los coeficientes de cualquier <b>y</b> salen directamente de productos internos, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, sin reducción por renglones. Si además los vectores tienen longitud 1, la base es <b>ortonormal</b>, y una matriz <i>U</i> con columnas ortonormales cumple ${tex.inline("U^TU = I")}: conserva longitudes y ángulos, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}. Una matriz cuadrada así es una <b>matriz ortogonal</b>, con ${tex.inline("U^{-1} = U^T")}.</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ es donde cae la perpendicular desde y",
  },
  {
    kicker: '6.3', title: "Proyecciones ortogonales", sub: "la mejor aproximación en un subespacio",
    body: `
      <p class="lede">Lo mismo funciona para cualquier subespacio <i>W</i> con una base ortogonal ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}: proyecta sobre cada vector de la base y suma.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>El plano de la figura está generado por ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} y ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}, que son ortogonales (${tex.inline('-4 + 5 - 1 = 0')}). Para ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>y <b>z</b> es ortogonal tanto a ${tex.inline('\\mathbf{u}_1')} como a ${tex.inline('\\mathbf{u}_2')}, y por tanto a todo el plano.</p>
      <p><b>El teorema de la mejor aproximación.</b> ŷ es el punto de <i>W</i> más cercano a <b>y</b>: ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} para todo otro <b>v</b> en <i>W</i>. La razón es Pitágoras: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, una suma de dos partes ortogonales, así que su longitud al cuadrado es la suma de las de ellas. Aquí la distancia de <b>y</b> al plano es ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}.</p>
      <p>Con una base ortonormal como columnas de <i>U</i>, la fórmula se convierte en ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}.</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, su sombra ŷ en el plano y z que se levanta en vertical",
  },
  {
    kicker: '6.4', title: "El proceso de Gram–Schmidt", sub: "volver ortogonal una base",
    body: `
      <p class="lede">Cualquier base se puede volver ortogonal: conserva el primer vector y, de cada vector posterior, quita su proyección sobre los ya construidos. Para ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} y ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>Comprobación: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. En la figura, ${tex.inline('\\mathbf{x}_2')} proyecta su sombra sobre ${tex.inline('\\mathbf{x}_1')} y se levanta en ángulo recto. El conjunto generado nunca cambia: ${tex.inline('\\mathbf{v}_2')} es una combinación de ${tex.inline('\\mathbf{x}_1')} y ${tex.inline('\\mathbf{x}_2')}.</p>
      <p>Con más vectores, cada nuevo ${tex.inline('\\mathbf{v}_k')} resta su proyección sobre todos los ${tex.inline('\\mathbf{v}_j')} anteriores. Dividir cada uno entre su longitud da una base ortonormal: aquí ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} y ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}.</p>
      <p><b>Factorización QR.</b> Registrar el proceso en forma de matrices da ${tex.inline("A = QR")}, con las columnas de <i>Q</i> ortonormales y <i>R</i> triangular superior, ${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>Las computadoras usan QR para resolver problemas de mínimos cuadrados y para hallar valores propios.</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ pierde su sombra sobre x₁ y queda en ángulo recto",
  },
  {
    kicker: '6.5', title: "Mínimos cuadrados", sub: "las ecuaciones normales A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">Cuando ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} no tiene solución, lo mejor que se puede hacer es hallar una ${tex.inline('\\hat{\\mathbf{x}}')} que haga que ${tex.inline('A\\hat{\\mathbf{x}}')} quede lo más cerca posible de <b>b</b>: una <b>solución de mínimos cuadrados</b>. ${tex.inline('A\\hat{\\mathbf{x}}')} recorre Col <i>A</i>, así que, por 6.3, el más cercano es la proyección de <b>b</b>, y el error ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} es ortogonal a toda columna de <i>A</i>. Eso dice ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>Estas son las <b>ecuaciones normales</b>. Para una recta ${tex.inline("y = \\beta_0 + \\beta_1x")} que pase por los datos (hipotéticos) del inicio, <i>A</i> tiene una columna de 1 y una columna con los valores de <i>x</i>:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>Resolver ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} da ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}: la recta ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}. Sus residuos son −0.4, 0.8, −1, 1.2 y −0.6; sus cuadrados suman ${n(M.SSE)}.</p>
      <p>La figura dibuja cada residuo al cuadrado como un cuadrado real. Al girar la recta de prueba, el área total crece a ambos lados de la recta azul y es mínima sobre ella. Las mismas ecuaciones normales ajustan parábolas, planos y cualquier modelo que sea lineal en sus coeficientes desconocidos.</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "Los cuadrados son mínimos sobre la recta de mínimos cuadrados",
  },
  {
    kicker: '6.6', title: "Matrices simétricas y la SVD", sub: "toda matriz es una rotación, un estiramiento y una rotación",
    body: `
      <p class="lede">Una matriz <b>simétrica</b> (${tex.inline("A^T = A")}) tiene los mejores vectores propios posibles. <b>El teorema espectral</b>: sus valores propios son reales, los vectores propios de valores propios distintos son ortogonales, y se puede escribir ${tex.inline("A = PDP^T")} con <i>P</i> ortogonal. Estira el espacio a lo largo de ejes perpendiculares.</p>
      <p>Cualquier matriz, cuadrada o no, recibe el mismo tratamiento a través de la matriz simétrica ${tex.inline('A^TA')}. Para ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p>Los <b>valores singulares</b> son las raíces cuadradas, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} y ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}. Los ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} perpendiculares caen sobre vectores perpendiculares ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)}, con ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} y ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}: los ejes de la elipse de la figura. Esa es la <b>descomposición en valores singulares</b>:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>Léela de derecha a izquierda: ${tex.inline('V^T')} gira, Σ estira a lo largo de los ejes, <i>U</i> vuelve a girar. Toda matriz de <i>m</i> × <i>n</i> tiene una SVD. Conservar solo los valores singulares más grandes da la mejor aproximación de rango bajo de una matriz, que es como la SVD comprime imágenes y encuentra las direcciones principales en los datos (análisis de componentes principales).</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "Los v₁, v₂ perpendiculares del círculo caen sobre los ejes de la elipse",
  },
];

export const PLATES = {
  oData: { text: "Cinco puntos, datos hipotéticos. Una recta que pasara por todos resolvería un sistema inconsistente.", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "Una recta de prueba por (2, 3), con su pendiente oscilando alrededor de 0.8, la pendiente de mínimos cuadrados.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["suma de cuadrados", g(M.sse(b0, b1))]]; } },
  oRes: { text: "Los residuos, yᵢ − ŷᵢ. Los mínimos cuadrados minimizan la suma de sus cuadrados, 3.6 en el mejor caso.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["suma de cuadrados", g(M.sse(b0, b1))], ["mínimo posible", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: todo v con u · v = 0, la recta que pasa por ⟨−1, 3⟩.", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩.", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v, de longitud 2, girando. u · v = ‖u‖‖v‖cos θ: positivo para θ agudo, 0 a 90°, negativo más allá.", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "La recta L generada por u = ⟨2, 1⟩.", facts: () => [["u · u", '5']] },
  pY: { text: "y, moviéndose alrededor de ⟨1, 3⟩.", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: el punto de L más cercano a y.", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, la parte de y ortogonal a L. Su longitud es la distancia de y a L.", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "El plano W generado por los vectores ortogonales u₁ = ⟨2, 5, −1⟩ y u₂ = ⟨−2, 1, 1⟩ (dibujados más cortos).", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y, que sube y baja por ⟨1, 2, 3⟩ perpendicularmente al plano. Su sombra ŷ se queda quieta.", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, el punto de W más cercano a y.", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, ortogonal a u₁ y a u₂. En y = ⟨1, 2, 3⟩ es ⟨1.4, 0, 2.8⟩, de longitud √9.8.", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, conservado como v₁, y la recta que genera.", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, a unos 37° de x₁.", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "La proyección de x₂ sobre x₁: (4/5)x₁ = ⟨1.6, 0.8⟩.", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ menos (parte de) su sombra. Al quitarla toda, v₂ = ⟨−0.6, 1.2⟩, ortogonal a v₁.", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "Los cinco puntos de datos.", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, a partir de A<sup>T</sup>Aβ = A<sup>T</sup>y.", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["suma de cuadrados", g(M.SSE)]] },
  lTrial: { text: "Una recta de prueba por (2, 3).", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "Cada residuo dibujado como un cuadrado. Su área total es la suma de los residuos al cuadrado.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["área total", g(M.sse(b0, b1))], ["mínimo posible", g(M.SSE)]]; } },
  vCircle: { text: "El círculo unitario (gris) y su imagen (rojo) bajo la matriz del momento, de I a A = [[3, 0], [4, 5]].", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "Las imágenes de v₁ = ⟨1, 1⟩/√2 y v₂ = ⟨1, −1⟩/√2. A toda su intensidad son σ₁u₁ y σ₂u₂: perpendiculares, los ejes de la elipse.", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};

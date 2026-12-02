// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Parâmetros, vetores e matrizes", sub: "movimento, direção e transformação",
    body: `
      <p class="lede">Até aqui, toda função tomava uma entrada e dava uma saída. Este capítulo descreve coisas que se movem e coisas que são movidas: um ponto percorrendo uma trajetória, uma seta com comprimento e direção, uma grade de números que gira ou estica o plano inteiro.</p>
      <p>A Unidade 4 faz parte do curso AP Precalculus, mas não é cobrada na prova AP.</p>
      <p>O ponto da figura percorre um oito. Sua posição é um par de funções do tempo, ${tex.inline(String.raw`x = 3\sin t`)} e ${tex.inline(String.raw`y = 2\sin 2t`)}, e a seta azul mostra para onde ele se dirige a cada instante. Um gráfico de <i>y</i> em função de <i>x</i> jamais poderia desenhar essa curva: ela se cruza na origem.</p>
      <p>Três ferramentas sustentam o capítulo: as <b>funções paramétricas</b> (as coordenadas de um ponto, cada uma função de um parâmetro <i>t</i>), os <b>vetores</b> (grandezas com tamanho e direção) e as <b>matrizes</b> (tabelas de números que agem sobre vetores). No caminho aparecem as curvas que equações em <i>x</i> e <i>y</i> desenham sem que seja preciso isolar nenhuma das duas: círculos, elipses, parábolas e hipérboles.</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Uma trajetória e a direção em que ela segue",
  },
  {
    kicker: '4.1', title: "Funções paramétricas", sub: "um ponto para cada valor de t",
    body: `
      <p class="lede">Uma <b>função paramétrica</b> dá as duas coordenadas de um ponto em termos de uma terceira variável, o parâmetro <i>t</i>: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. Conforme <i>t</i> percorre um intervalo, o ponto traça uma curva, em um sentido.</p>
      <p>Tome ${tex.inline(String.raw`x(t) = t^2 - 1`)} e ${tex.inline(String.raw`y(t) = 2t`)} para ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}. Uma tabela de valores dá os pontos; unidos na ordem de <i>t</i>, eles dão a curva:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>O ponto parte de (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}), move-se para a esquerda e para cima até (${g(M.px(0))}, 0) em <i>t</i> = 0 e depois para a direita e para cima até (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}). Os cones na curva registram esse sentido, que a curva sozinha não mostra.</p>
      <p>Esta curva não é o gráfico de uma função de <i>x</i>: em <i>x</i> = ${g(M.px(2))} há dois pontos, ${g(M.py(-2))} e ${g(M.py(2))}. Uma curva paramétrica pode fazer isso. <b>Eliminar o parâmetro</b> recupera uma equação em <i>x</i> e <i>y</i>: a partir de ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>Essa equação mantém os pontos, mas perde o ritmo: ela não diz mais onde o ponto está em <i>t</i> = 1, nem para que lado ele vai.</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "Funções paramétricas que modelam movimento plano", sub: "esquerda e direita por x(t), para cima e para baixo por y(t)",
    body: `
      <p class="lede">Quando <i>t</i> é o tempo, uma função paramétrica é o movimento de uma partícula no plano. Cada coordenada pode ser lida separadamente: <i>x</i>(<i>t</i>) é a posição esquerda–direita, <i>y</i>(<i>t</i>) a posição para cima–para baixo.</p>
      <p>A partícula aqui tem ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} e ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} para ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>Os dois gráficos sob a trajetória distinguem o movimento:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) decresce para ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} e cresce para ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}: a partícula se move para a <b>esquerda</b> e depois para a <b>direita</b>. Seu ponto mais à esquerda é (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}), no mínimo de <i>x</i>(<i>t</i>).</li>
        <li><i>y</i>(<i>t</i>) cresce para ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}, decresce para ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} e cresce de novo para ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}: <b>sobe</b>, <b>desce</b>, <b>sobe</b>. Sua altura máxima, ${g(M.my(1))}, é atingida duas vezes, em <i>t</i> = 1 e <i>t</i> = 4.</li>
      </ul>
      <p>Juntas: para ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}, as duas coordenadas crescem, então a partícula se move para a direita e para cima. Para 1 &lt; <i>t</i> &lt; 2, ela se move para a esquerda e para baixo. Uma virada em uma coordenada não é uma parada: em <i>t</i> = ${M.TURN_X}, a partícula inverte seu sentido esquerda–direita enquanto continua descendo.</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "Uma partícula e suas duas coordenadas",
  },
  {
    kicker: '4.3', title: "Funções paramétricas e taxas de variação", sub: "Δx/Δt, Δy/Δt e sua razão",
    body: `
      <p class="lede">Em um intervalo de tempo, cada coordenada tem sua própria <b>taxa de variação média</b>. A razão entre elas é a taxa de variação média de <i>y</i> em relação a <i>x</i>: a inclinação da corda entre as duas posições.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>Para a partícula da seção 4.2 em ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}: ela vai de (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) a (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}), então</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>Em média, a partícula se moveu ${g(DXR)} unidades para a direita e ${g(DYR)} unidade para cima por segundo, e ${g(DYR / DXR)} unidade para cima para cada unidade para a direita. Em ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)}, as taxas são ${g(DXR2)} e ${g(DYR2)}: para a esquerda e para cima, e a inclinação da corda é ${tex.inline(String.raw`-\tfrac{4}{3}`)}.</p>
      <p>Os sinais dão a direção: um Δ<i>x</i>/Δ<i>t</i> positivo é para a direita, um Δ<i>y</i>/Δ<i>t</i> positivo é para cima. Quando Δ<i>x</i> = 0, a razão não está definida e a corda fica vertical, como em [1, 3], onde <i>x</i> começa e termina em ${g(M.mx(1))}.</p>
      <p>A figura desliza o intervalo de um segundo [<i>t</i>, <i>t</i> + 1] ao longo da trajetória. Quanto menor o intervalo, mais sua corda se aproxima da direção em que a partícula está indo naquele instante.</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "Cordas em intervalos de um segundo",
  },
  {
    kicker: '4.4', title: "Círculos e retas definidos parametricamente", sub: "dar voltas e ir em linha reta",
    body: `
      <p class="lede">Um ponto no ângulo <i>t</i> de um círculo de raio <i>r</i> em torno de (<i>h</i>, <i>k</i>) é ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}. Conforme <i>t</i> vai de 0 a 2π, ele dá uma volta, no sentido <b>anti-horário</b>, partindo do ponto mais à direita.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Este é o círculo ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}, pois ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}. Trocar o sinal do termo do seno, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, traça o mesmo círculo no sentido <b>horário</b>; fazer <i>t</i> percorrer [0, π] desenha apenas metade dele.</p>
      <p>Um <b>segmento</b> de (<i>x</i>₁, <i>y</i>₁) a (<i>x</i>₂, <i>y</i>₂) é traçado em ritmo constante conforme <i>t</i> vai de 0 a 1:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>De <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) a <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}): ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. Em <i>t</i> = ½, o ponto é o ponto médio (${g(M.sx(0.5))}, ${g(M.sy(0.5))}). Em um intervalo de tempo [<i>t</i>₁, <i>t</i>₂], troque <i>t</i> por ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}.</p>
      <p>Deixar <i>t</i> assumir todo valor real estende o segmento à <b>reta</b> inteira. Sua inclinação é a razão das taxas, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, a mesma em todo <i>t</i>: é isso que a torna uma reta.</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "Um círculo e um segmento, parametrizados",
  },
  {
    kicker: '4.5', title: "Funções definidas implicitamente", sub: "uma equação em x e y, não isolada em nenhuma das duas",
    body: `
      <p class="lede">Uma equação em <i>x</i> e <i>y</i> define uma curva <b>implicitamente</b>: a curva é o conjunto de todos os pontos cujas coordenadas tornam a equação verdadeira. Nenhuma das variáveis precisa ser escrita como função da outra.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>Para testar um ponto, substitua-o: (1, 2) dá 1 − 2 + 4 = 3, então está na curva; (1, 1) dá 1, então não está. A curva passa por seis pontos de coordenadas inteiras, marcados na figura.</p>
      <p>Para achar os pontos acima de um dado <i>x</i>, resolva para <i>y</i>. Como uma quadrática em <i>y</i>, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, então</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>Em <i>x</i> = 1 isso é ${tex.inline(String.raw`(1 \pm 3)/2`)}: <i>y</i> = ${g(M.yUp(1))} ou ${g(M.yDn(1))}. A reta vertical <i>x</i> = <i>a</i> da figura encontra a curva duas vezes para −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}, então <i>y</i> não é função de <i>x</i>; as metades superior e inferior, cada uma, são. Elas se unem onde a raiz quadrada é 0, em <i>x</i> = ±${M.IMP_X}: o ponto mais à direita é (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) e o mais à esquerda (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}). Além deles, ${tex.inline(String.raw`12 - 3x^2 < 0`)} e não há ponto algum.</p>
      <p>Trocar <i>x</i> e <i>y</i> não altera a equação, então a curva é simétrica em relação à reta <i>y</i> = <i>x</i>: seu ponto mais alto é (1, 2), o espelho de (2, 1). A curva é uma elipse, inclinada 45°.</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3, cortada por x = a",
  },
  {
    kicker: '4.6', title: "Seções cônicas", sub: "parábola, elipse, hipérbole",
    body: `
      <p class="lede">Corte um cone duplo com um plano e a borda do corte é uma <b>seção cônica</b>: uma elipse (um círculo se o plano é horizontal), uma parábola se o plano é paralelo à lateral do cone, uma hipérbole se corta as duas metades. Cada uma tem uma equação do segundo grau em <i>x</i> e <i>y</i>.</p>
      <p>Na forma padrão, com o vértice ou o centro em (<i>h</i>, <i>k</i>), a parábola, a elipse e a hipérbole são</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `vértice (0, 0), foco (0, ${M.PARA.p}), diretriz <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `centro (0, 0), eixos ${2 * M.ELL.a} e ${2 * M.ELL.b}, focos (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `vértices (±${M.HYP.a}, 0), assíntotas <i>y</i> = ±½<i>x</i>`]])}
      <p>Cada cônica é também um conjunto de pontos com uma propriedade de distância, que a figura mede conforme <i>P</i> se move. Na parábola, <i>P</i> está tão longe do foco quanto da diretriz. Na elipse, as distâncias aos dois focos somam ${2 * M.ELL.a}, o eixo maior. Na hipérbole, elas diferem por ${2 * M.HYP.a}. Em ambas, os focos ficam a uma distância <i>c</i> do centro, com ${tex.inline(String.raw`c^2 = a^2 - b^2`)} para a elipse e ${tex.inline(String.raw`c^2 = a^2 + b^2`)} para a hipérbole.</p>
      <p>Os ramos da hipérbole se aproximam das retas ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} longe do centro. Uma equação que não está na forma padrão é levada a ela por <b>completamento de quadrados</b>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>uma elipse com centro em (1, 1). Termos quadráticos nas duas variáveis com o mesmo sinal dão uma elipse; com sinais opostos, uma hipérbole; um quadrado em apenas uma variável dá uma parábola.</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "Três cônicas e as distâncias que as definem",
  },
  {
    kicker: '4.7', title: "Parametrização de funções definidas implicitamente", sub: "um parâmetro para uma curva que não tem nenhum",
    body: `
      <p class="lede">Uma curva dada por uma equação muitas vezes pode ser traçada também por uma função paramétrica, o que acrescenta um sentido e um ponto de partida. O truque é uma identidade que a equação já contém.</p>
      <p>Para a elipse ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}, faça ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} e ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}; então a equação fica ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}, verdadeira para todo <i>t</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>A figura constrói cada ponto a partir de dois círculos: o raio no ângulo <i>t</i> encontra o círculo de raio ${M.ELL.a}, que dá <i>x</i>, e o círculo de raio ${M.ELL.b}, que dá <i>y</i>. O ponto parte de (${M.ELL.a}, 0) e vai no sentido anti-horário.</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>A hipérbole usa ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}. Uma parametrização nunca é única: ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} para ${tex.inline(String.raw`-4 \le t \le 4`)} traça a mesma curva que ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} da seção 4.1, subindo com metade da rapidez. Até a elipse inclinada da seção 4.5 tem uma, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: substituindo, obtém-se ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}.</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "A elipse, a partir de dois círculos",
  },
  {
    kicker: '4.8', title: "Vetores", sub: "um comprimento e uma direção",
    body: `
      <p class="lede">Um <b>vetor</b> tem módulo e direção, e nada mais: o lugar onde é desenhado não importa. No plano, ele é escrito por suas componentes, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, a variação na horizontal e a variação na vertical.</p>
      <p>O vetor de <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) a <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) é ${vec(PQ)}, extremidade menos origem. Seu <b>módulo</b> é ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}, e dividir por ele dá o <b>vetor unitário</b> em sua direção, ${vec(M.scale(1 / M.len(PQ), PQ))}. Um vetor de módulo <i>r</i> com ângulo de direção θ é ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}.</p>
      <p>Com <b>u</b> = ${vec(M.VU)} e <b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>Somar é dispô-los <b>ponta com cauda</b>: deslize <b>v</b> para começar onde <b>u</b> termina, e a soma vai do início de um ao fim do outro. Multiplicar por <i>k</i> multiplica o comprimento por |<i>k</i>| e inverte o sentido se <i>k</i> &lt; 0.</p>
      <p>O <b>produto escalar</b> multiplica as componentes correspondentes e soma: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. Ele dá o ângulo entre dois vetores:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>Um produto escalar 0 significa que os vetores são perpendiculares: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, ponta com cauda",
  },
  {
    kicker: '4.9', title: "Funções vetoriais", sub: "um vetor posição que se move",
    body: `
      <p class="lede">Uma <b>função vetorial</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} é uma função paramétrica escrita como vetor: a seta da origem até a partícula no instante <i>t</i>.</p>
      <p>Aqui ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} para ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}. Sua componente <i>x</i> sempre cresce, então a partícula sempre se move para a direita; sua componente <i>y</i> sobe até ${g(M.vy(2))} em <i>t</i> = 2 e depois cai. Em <i>t</i> = 2, a partícula está a ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} da origem.</p>
      <p>A variação da posição entre dois instantes também é um vetor, o <b>deslocamento</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. De <i>t</i> = ${M.V_A} a <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>Dividido pelos ${M.V_B - M.V_A} segundos que levou, esse é a <b>taxa de variação média</b> de <b>p</b>, ${vec(AVV)} por segundo: em média ${g(AVV[0])} unidades para a direita e nenhuma variação líquida na altura, embora a partícula tenha subido e descido no meio do caminho.</p>
      <p>A seta vermelha da figura é o deslocamento no segundo seguinte, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}. Sua componente <i>x</i> é sempre 2; sua componente <i>y</i>, ${tex.inline(String.raw`3 - 2t`)}, diminui e se torna negativa quando a trajetória atinge o topo.</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t) e sua variação em um segundo",
  },
  {
    kicker: '4.10', title: "Matrizes", sub: "linhas vezes colunas",
    body: `
      <p class="lede">Uma <b>matriz</b> é uma tabela retangular de números; uma matriz <i>m</i> × <i>n</i> tem <i>m</i> linhas e <i>n</i> colunas. Duas matrizes podem ser multiplicadas quando a primeira tem tantas colunas quanto a segunda tem linhas: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) é <i>m</i> × <i>p</i>.</p>
      <p>Cada entrada do produto é um produto escalar: a linha <i>i</i> da primeira com a coluna <i>j</i> da segunda. Com</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>a entrada do canto superior esquerdo de <i>AB</i> é ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}. A ordem importa: <i>AB</i> ≠ <i>BA</i>.</p>
      <p>O <b>determinante</b> de uma matriz 2 × 2 é um único número:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>Seu valor absoluto é a <b>área do paralelogramo</b> gerado por suas duas colunas, aqui ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ e ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} unidades quadradas, o que os quadrados da grade sob a figura confirmam. Deslizar a segunda coluna ao longo da primeira muda a forma, mas não a base nem a altura, então a área continua ${DA}, e ad − bc também. Os determinantes se multiplicam: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "O determinante como área",
  },
  {
    kicker: '4.11', title: "A inversa e o determinante de uma matriz", sub: "desfazer uma matriz, quando é possível",
    body: `
      <p class="lede">A <b>identidade</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} não muda nada do que multiplica. A <b>inversa</b> de <i>A</i> é a matriz ${tex.inline(String.raw`A^{-1}`)} com ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}. Para uma matriz 2 × 2, troque os elementos da diagonal, troque o sinal das outras duas entradas e divida pelo determinante:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>A inversa existe exatamente quando <b>det <i>A</i> ≠ 0</b>. Na figura, <i>A</i> leva o quadrado unitário a um paralelogramo de área ${DA}, e ${tex.inline(String.raw`A^{-1}`)} o traz de volta, reduzindo as áreas pelo mesmo fator: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. A matriz ${tex.inline(mt(M.MS))} tem determinante ${M.det(M.MS)}: suas colunas apontam para o mesmo lado, ela achata o quadrado sobre uma reta, e nenhuma matriz pode desachatá-lo.</p>
      <p>Uma inversa resolve um sistema. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} e ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} é <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩, então</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>Verifique: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} e ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}. Quando det = 0, o sistema não tem solução ou tem infinitas, nunca exatamente uma.</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, depois A⁻¹; e uma matriz sem inversa",
  },
  {
    kicker: '4.12', title: "Transformações lineares e matrizes", sub: "as colunas são para onde i e j vão",
    body: `
      <p class="lede">Uma <b>transformação linear</b> do plano leva cada vetor ⟨<i>x</i>, <i>y</i>⟩ a ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩. Isso é a multiplicação pela matriz ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, e ela é determinada pelo que faz com dois vetores: sua primeira coluna é para onde vai ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)}, e a segunda é para onde vai ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)}.</p>
      <p>Uma transformação linear mantém a origem fixa, as retas retas e as retas paralelas paralelas, e respeita somas e múltiplos: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>Girar o plano no sentido anti-horário por θ leva <b>i</b> a ⟨cos θ, sen θ⟩ e <b>j</b> a ⟨−sen θ, cos θ⟩, então</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`rotação de ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["reflexão em relação ao eixo <i>x</i>", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`dilatação por ${M.DIL}`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["alongamento horizontal por 2", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>O determinante é o fator pelo qual a transformação multiplica toda área. Rotações e reflexões conservam as áreas (|det| = 1); uma dilatação por ${M.DIL} as multiplica por ${M.DIL ** 2}. Um determinante negativo significa que o plano foi virado do avesso: <b>i</b> e <b>j</b> trocam sua ordem em torno da origem.</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "Uma rotação, por suas colunas",
  },
  {
    kicker: '4.13', title: "Matrizes como funções", sub: "composição é multiplicação",
    body: `
      <p class="lede">Uma matriz é uma função: vetores entram, vetores saem. Fazer uma transformação depois da outra é uma <b>composição</b>, e sua matriz é o produto, com a primeira aplicada escrita à <b>direita</b>.</p>
      <p>Seja <i>A</i> a que gira o plano 90° e <i>B</i> a que o estica na horizontal por 2. Aplicar <i>A</i> primeiro e depois <i>B</i> é ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>Acompanhe ⟨${M.CP[0]}, ${M.CP[1]}⟩: <i>A</i> o gira para ${vec(M.app(M.CA, M.CP))}, depois <i>B</i> o estica para ${vec(M.app(M.CBA, M.CP))}, o mesmo que ${tex.inline(String.raw`BA${cv(M.CP)}`)}. Na outra ordem, <i>AB</i> o leva a ${vec(M.app(M.CAB, M.CP))}: esticar primeiro e girar depois é uma função diferente.</p>
      <p>A matriz <b>inversa</b> é a função inversa: ela desfaz a transformação e só existe quando det ≠ 0. Uma composição é desfeita na ordem inversa, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: desesticar e depois desgirar. Aplicar a mesma transformação <i>n</i> vezes é a potência ${tex.inline(String.raw`A^n`)}; quatro quartos de volta formam uma volta inteira, então ${tex.inline(String.raw`A^4 = I`)}.</p>
      <p>As matrizes também agem sobre coisas que não são posições. Um vetor pode guardar as quantidades em cada um de vários estados, e uma matriz pode movê-las entre os estados, passo a passo. Esse é o assunto da próxima página.</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "Girar e depois esticar: BA",
  },
  {
    kicker: '4.14', title: "Matrizes que modelam contextos", sub: "uma matriz de transição, passo a passo",
    body: `
      <p class="lede">Uma <b>matriz de transição</b> move quantidades entre estados. Cada coluna diz para onde vai o conteúdo de um estado em um passo, então cada coluna soma 1. Multiplicar o <b>vetor de estado</b> pela matriz dá o próximo estado.</p>
      <p>Um sistema de bicicletas compartilhadas tem duas estações (números hipotéticos). A cada noite, ${g(M.TM[0][0] * 100)}% das bicicletas em <i>A</i> ficam e ${g(M.TM[1][0] * 100)}% são levadas para <i>B</i>; ${g(M.TM[1][1] * 100)}% das de <i>B</i> ficam e ${g(M.TM[0][1] * 100)}% vão para <i>A</i>. Com ${M.S0[0]} bicicletas em cada uma:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>A terceira noite dá ${vec(S3)}. Após <i>n</i> noites, o estado é ${tex.inline(String.raw`T^n\mathbf{s}_0`)}. O total continua ${M.TOTAL}, pois cada coluna soma 1. Para voltar uma noite, multiplique pela inversa: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, e ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>As barras da figura se acomodam em direção a um <b>estado estável</b>, um estado que <i>T</i> deixa inalterado: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}. Nele, as bicicletas que saem de <i>A</i> a cada noite devem ser iguais às que chegam: ${tex.inline(String.raw`0.2a = 0.3b`)}, com ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}, então ${vec(M.STEADY)}. Aqui a diferença para ele cai pela metade a cada noite: ${M.STEADY[0]} − <i>a</i> passa por ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}.</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "Bicicletas em duas estações, noite após noite",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "Todo ponto (3 sen t, 2 sen 2t) para 0 ≤ t ≤ 2π. Ele passa pela origem duas vezes, em t = 0 e t = π, indo em direções diferentes cada vez; os cones mostram o sentido do percurso.", facts: () => [["intervalo de x", `de −${M.OPEN.a} a ${M.OPEN.a}`], ["intervalo de y", `de −${M.OPEN.b} a ${M.OPEN.b}`]] },
  oPoint: { text: "O ponto no instante t. Seu x vai e volta uma vez por volta, enquanto seu y vai e volta duas vezes, e é isso que dobra a trajetória em um oito.", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `A direção em que o ponto segue: sua variação de posição no próximo intervalo de ${M.OPEN.dt} s, dividida por ${M.OPEN.dt}. Intervalos menores dão quase a mesma seta.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "A curva x = t² − 1, y = 2t para −2 ≤ t ≤ 2. Eliminando t, obtém-se x = y²/4 − 1, uma parábola aberta para a direita.", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "As cinco linhas da tabela, t = −2 a 2. Unidas na ordem de t, elas esboçam a curva e seu sentido.", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "O ponto (x(t), y(t)) conforme t aumenta. Ele sobe o tempo todo, pois y = 2t cresce; move-se para a esquerda até t = 0 e para a direita depois.", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "A trajetória da partícula em 0 ≤ t ≤ 4, com sua posição a cada segundo inteiro.", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "A partícula. Leia seu movimento esquerda–direita em x(t) e seu movimento para cima–para baixo em y(t), separadamente.", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 em função de t. Decrescente até t = 2, crescente depois: a partícula se move para a esquerda e depois para a direita. O mínimo, x = 1, é o ponto mais à esquerda.", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t em função de t. Crescente até t = 1, decrescente até t = 3, crescente de novo: sobe, desce, sobe.", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "A partícula da seção 4.2, x = t² − 4t + 5, y = t³ − 6t² + 9t.", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `A corda de t = ${M.R_A} a t = ${M.R_B}. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, então sua inclinação é ${g(DYR / DXR)}.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "A corda de p(t) a p(t + 1). Sua inclinação é a taxa de variação média de y em relação a x nesse segundo: (Δy/Δt)/(Δx/Δt).", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "indefinida (vertical)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "A variação na horizontal, Δx, e a variação na vertical, Δy, ao longo do segundo. Em um segundo, elas também são as taxas médias Δx/Δt e Δy/Δt.", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `O círculo de raio ${M.CIRC.r} em torno de (${M.CIRC.h}, ${M.CIRC.k}): (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. Os cones mostram o sentido anti-horário.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "O ponto (h + r cos t, k + r sen t) e seu raio. O ângulo t é medido no sentido anti-horário a partir da direção para a direita.", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `O segmento de A a B: x = −3 + 8t, y = −2 + 4t para 0 ≤ t ≤ 1. Sua inclinação é ${SEGD[1]}/${SEGD[0]}.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "O ponto A + t(B − A), movendo-se em ritmo constante de A (t = 0) a B (t = 1).", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "Todos os pontos com x² − xy + y² = 3: uma elipse, inclinada 45°, simétrica em relação a y = x.", facts: () => [["x de", `de −${M.IMP_X} a ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "Os seis pontos de coordenadas inteiras. Cada um satisfaz a equação exatamente.", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "A reta x = a cruza a curva em y = (a ± √(12 − 3a²))/2: dois valores de y para um x, o superior (vermelho) e o inferior (azul).", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["y superior", g(M.yUp(a), 2)], ["y inferior", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, ou x² = 4y. Todo ponto P está à mesma distância do foco (0, 1) e da diretriz y = −1.", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["ao foco", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["à diretriz", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. De qualquer ponto P, as distâncias aos focos (±√5, 0) somam ${2 * M.ELL.a}, o comprimento do eixo maior.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, dois ramos entre as assíntotas y = ±x/2. De qualquer ponto P, as distâncias aos focos (±√5, 0) diferem por ${2 * M.HYP.a}.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "A elipse x²/9 + y²/4 = 1, traçada no sentido anti-horário a partir de (3, 0) por x = 3 cos t, y = 2 sen t.", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "Círculos de raio 3 e 2 e o raio no ângulo t. O círculo grande dá o x do ponto, o pequeno dá seu y.", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "O ponto (3 cos t, 2 sen t): diretamente abaixo ou acima de onde o raio encontra o círculo grande, e na mesma altura de onde ele encontra o pequeno.", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 3 na horizontal, 1 para cima. Seu ângulo de direção é cerca de 18.4°.", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩. Movê-lo não o altera: o mesmo comprimento e a mesma direção onde quer que seja desenhado.", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, do início de u à ponta de v quando v começa onde u termina.", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "O ângulo entre u e v, pelo produto escalar: cos θ = 5/(√10 · √5) = 1/√2.", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "A trajetória da partícula, p(t) = ⟨2t, 4t − t²⟩, com sua posição a cada segundo inteiro.", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "O vetor posição p(t): suas componentes são as coordenadas da partícula.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "O deslocamento no segundo seguinte, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: sempre 2 para a direita; para cima enquanto 3 − 2t > 0, para baixo depois.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `O paralelogramo sobre as colunas da matriz. Sua área é |ad − bc|: ${DA} em todo instante, pois deslizar um lado ao longo do outro mantém a base e a altura.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "As duas colunas da matriz, desenhadas como vetores a partir da origem. A vermelha continua ⟨3, 1⟩; a azul desliza ao longo dela.", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["coluna 1", vec([A[0][0], A[1][0]])], ["coluna 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `O quadrado unitário e o papel dentro dele, levados de I a A e de volta. A multiplica toda área por ${DA}; A⁻¹ a divide por ${DA}.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "Onde i e j chegam: as colunas da matriz que faz o transporte.", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "A matriz [[2, 1], [4, 2]]: suas colunas ⟨2, 4⟩ e ⟨1, 2⟩ estão sobre uma mesma reta, então o quadrado é achatado em um segmento de área 0. Muitos pontos caem no mesmo ponto, então nada pode levá-los de volta.", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "O quadrado unitário e a grade ao redor, girados com o plano. Comprimentos, ângulos e áreas são conservados.", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "As imagens de i e j. São as colunas da matriz: ⟨cos θ, sen θ⟩ e ⟨−sen θ, cos θ⟩.", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, então sua imagem é 3L(i) + L(j). Em ${M.ROT}°, isso é 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "O quadrado unitário por A (um quarto de volta) e depois por B (dobrar todo x). O resultado é o quadrado sob a matriz única BA.", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "As imagens de i e j: as colunas da matriz até aqui. Sob BA, elas são ⟨0, 1⟩ e ⟨−2, 0⟩.", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ girado por A para ⟨−2, 1⟩ e depois esticado por B para ⟨−4, 1⟩. Na outra ordem, AB, ele cairia em ⟨−2, 2⟩.", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `Bicicletas em A a cada manhã. Das bicicletas de A, ${g(M.TM[0][0] * 100)}% ficam; ${g(M.TM[0][1] * 100)}% das de B chegam.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["em A", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `Bicicletas em B a cada manhã. Das bicicletas de B, ${g(M.TM[1][1] * 100)}% ficam; ${g(M.TM[1][0] * 100)}% das de A chegam.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["em B", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `O estado estável ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${g(M.TM[1][0] * 100)}% de ${M.STEADY[0]} saem de A e ${g(M.TM[0][1] * 100)}% de ${M.STEADY[1]} chegam, ${g(M.TM[1][0] * M.STEADY[0])} em cada sentido.`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};

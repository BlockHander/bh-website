// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Sistemas lineares", sub: "retratos de fase e autovalores",
    body: `
      <p class="lede">Duas quantidades que mudam juntas, cada uma a uma taxa definida por ambas, formam um sistema. Escrito com uma matriz, um sistema linear é uma única equação:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>Cada ponto do plano é um estado (<i>x</i>₁, <i>x</i>₂), e o sistema lhe dá uma velocidade: as setas cinzas. Uma solução é um caminho que as segue, uma <b>trajetória</b>, e todas juntas formam o <b>retrato de fase</b>.</p>
      <p>Aqui toda trajetória se enrola em espiral até a origem. O capítulo mostra como os autovalores de <i>A</i> decidem a imagem: uma sela (6.2), um nó (6.3), uma espiral ou um centro (6.4) e um mapa de todos eles (6.5).</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "Um sorvedouro espiral",
  },
  {
    kicker: '6.1', title: "Sistemas de equações", sub: "e o plano de fase",
    body: `
      <p class="lede">Qualquer equação de ordem superior pode ser escrita como um sistema de primeira ordem. Para a mola do capítulo 3, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, faça ${t(String.raw`x_1 = y`)} e ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>O estado (<i>y</i>, <i>y</i>′), posição e velocidade juntas, é um ponto no <b>plano de fase</b> (à esquerda). Conforme a mola oscila, o ponto gira para dentro, cruzando o eixo <i>y</i> sempre que a massa está no alto ou no fundo de uma oscilação (<i>y</i>′ = 0). A folha da direita traça sua primeira coordenada contra o tempo: a mesma onda amortecida do capítulo 3.</p>
      <p>O plano de fase deixa o tempo de fora, mas mostra num relance para onde vai cada estado inicial. Sistemas também surgem diretamente: dois tanques conectados, duas espécies em competição, as correntes em um circuito de duas malhas.</p>
      <p>A teoria do capítulo 3 se mantém. As soluções de ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} podem ser somadas e multiplicadas por constantes, e duas independentes geram todas.</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "y″ + 0.5y′ + 4y = 0 no plano de fase",
  },
  {
    kicker: '6.2', title: "Autovalores e selas", sub: "soluções em linha reta",
    body: `
      <p class="lede">Procure soluções que se movem ao longo de uma reta fixa: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. Substituir dá ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}, então</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ é um <b>autovalor</b> e <b>v</b> um <b>autovetor</b>. Para ${t(String.raw`A = ${mat(M.A_SA)}`)}: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, então λ = 3 com ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, e λ = −1 com ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>Na reta azul que passa por ${t(String.raw`\mathbf{v}_2`)} as soluções encolhem em direção à origem; na reta que passa por ${t(String.raw`\mathbf{v}_1`)} elas crescem afastando-se dela. Toda outra solução faz as duas coisas: entra ao longo de ${t(String.raw`\mathbf{v}_2`)} enquanto o termo ${t('e^{-t}')} dura, depois sai ao longo de ${t(String.raw`\mathbf{v}_1`)}. Autovalores reais de sinais opostos formam uma <b>sela</b>, sempre instável.</p>
      <p>A solução vermelha começa em (−1.2, 2.6): ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "Uma sela: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "Nós", sub: "dois autovalores de mesmo sinal",
    body: `
      <p class="lede">Para ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, então λ = −1 com ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} e λ = −4 com ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>Os dois termos decaem, então toda solução vai para a origem: um <b>nó estável</b>, ou sorvedouro. O termo ${t('e^{-4t}')} morre muito mais rápido, então perto da origem o que sobra é ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}: as trajetórias chegam tangentes ao autovetor <b>lento</b> ${t(String.raw`\mathbf{v}_1`)}. Longe, percorridas para trás, elas correm paralelas ao rápido.</p>
      <p>A solução vermelha a partir de (−2.6, 1.2) primeiro cai rapidamente em direção à reta ${t(String.raw`\mathbf{v}_1`)}, depois desliza por ela até a origem.</p>
      <p>Com os dois autovalores positivos, as setas se invertem: um <b>nó instável</b>, ou fonte. Um autovalor repetido dá uma estrela (se há dois autovetores independentes) ou um nó impróprio (se há só um), a fronteira entre nós e espirais.</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "Um nó estável: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "Autovalores complexos", sub: "espirais e centros",
    body: `
      <p class="lede">Para ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, então ${t(String.raw`\lambda = -\tfrac12 \pm i`)}. Não há reta real ao longo da qual se mover.</p>
      <p>A solução complexa ${t(String.raw`e^{\lambda t}\mathbf{v}`)} ainda funciona, e suas partes real e imaginária são duas soluções reais. Com ${t(String.raw`\lambda = \alpha \pm i\beta`)} elas são ${t(String.raw`e^{\alpha t}`)} vezes combinações de ${t(String.raw`\cos\beta t`)} e ${t(String.raw`\sin\beta t`)}: rotação à taxa β enquanto a distância muda por ${t(String.raw`e^{\alpha t}`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>Aqui α = −½ &lt; 0: um <b>sorvedouro espiral</b>. Uma volta leva 2π, e cada volta reduz a distância por ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}. O sentido da rotação vem de uma única seta: em (1, 0), ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} aponta para baixo, então a espiral gira no sentido horário.</p>
      <p>Se α &gt; 0 a espiral se desenrola (uma fonte). Se α = 0, como em ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}, as trajetórias são elipses fechadas em torno de um <b>centro</b>: a mola sem amortecimento.</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "O plano traço-determinante", sub: "todos os retratos em um mapa",
    body: `
      <p class="lede">Os autovalores de uma matriz 2 × 2 dependem só do seu <b>traço</b> <i>T</i> = <i>a</i> + <i>d</i> e do seu <b>determinante</b> <i>D</i> = <i>ad</i> − <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>Então um único ponto (<i>T</i>, <i>D</i>) decide o retrato:</p>
      <ul>
        <li><i>D</i> &lt; 0: autovalores reais de sinais opostos, uma <b>sela</b>.</li>
        <li><i>D</i> &gt; 0 abaixo da parábola ${t("T^2 = 4D")}: reais, de mesmo sinal, um <b>nó</b>; um sorvedouro se <i>T</i> &lt; 0, uma fonte se <i>T</i> &gt; 0.</li>
        <li>Acima da parábola: complexos, uma <b>espiral</b>; um sorvedouro se <i>T</i> &lt; 0, uma fonte se <i>T</i> &gt; 0, um <b>centro</b> em <i>T</i> = 0.</li>
      </ul>
      <p>A origem é estável exatamente quando <i>T</i> &lt; 0 e <i>D</i> &gt; 0, o canto superior esquerdo. O ponto vermelho percorre um laço passando por todas as regiões, e a folha da direita redesenha o retrato de sua matriz: veja um nó virar espiral quando o ponto cruza a parábola, e um sorvedouro virar fonte quando cruza <i>T</i> = 0.</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "Traço, determinante e o retrato",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "Em cada ponto, a direção em que o estado se move: (−½x₁ + x₂, −x₁ − ½x₂).", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "Trajetórias de seis pontos de partida, cada uma girando em espiral no sentido horário até a origem.", facts: () => [["encolhe por volta", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "Uma solução, a partir de (2.6, 0), com seu rastro.", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "O campo de direções da mola como sistema: o estado se move para a direita quando y′ > 0.", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "O estado (y, y′) da mola, girando para dentro conforme a oscilação se apaga.", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "Sua primeira coordenada y contra o tempo: a oscilação do capítulo 3.", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "O campo de A = [[1, 1], [4, 1]].", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "As trajetórias entram ao longo de v₂ e saem ao longo de v₁: curvas semelhantes a hipérboles.", facts: () => [['type', "sela, instável"]] },
  saEigen: { text: "As retas dos autovetores. Sobre elas as soluções se movem em linha reta: para fora ao longo de v₁ = (1, 2), para dentro ao longo de v₂ = (1, −2).", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "A solução a partir de (−1.2, 2.6): 0.05e^(3t)v₁ − 1.25e^(−t)v₂.", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "O campo de A = [[−3, √2], [√2, −2]].", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "Toda trajetória termina na origem, chegando tangente a v₁.", facts: () => [['type', "nó estável"]] },
  noEigen: { text: "v₁ = (1, √2) para λ = −1, a direção lenta; v₂ = (−√2, 1) para λ = −4, a rápida. Elas são perpendiculares, pois A é simétrica.", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "A solução a partir de (−2.6, 1.2): ela perde rápido sua parte em v₂, depois desliza por v₁.", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: onde os autovalores são iguais. Abaixo dela são reais, acima, complexos.", facts: () => [["sobre ela", "λ = T/2, duas vezes"]] },
  tdAxes: { text: "D = 0 separa as selas do resto; T = 0 (acima de D = 0) separa os sorvedouros das fontes e contém os centros.", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "A matriz que se move [[T/2, 1], [T²/4 − D, T/2]], construída para ter este traço e este determinante.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "O retrato de fase da matriz que se move, redesenhado a cada quadro. Pontos vermelhos avançam no tempo; as retas azuis são autovetores, quando são reais.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};

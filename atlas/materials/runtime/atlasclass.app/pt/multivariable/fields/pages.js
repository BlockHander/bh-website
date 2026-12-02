// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Campos vetoriais e integrais de linha", sub: "uma seta em cada ponto e o trabalho de percorrê-las",
    body: `
      <p class="lede">O vento, a correnteza de um rio, a gravidade, um campo elétrico: cada um coloca uma <b>seta em cada ponto</b> do espaço. Uma função que faz isso é um <b>campo vetorial</b>.</p>
      <p>A figura mostra um dos mais simples, <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Cada partícula vermelha se move com a seta do lugar onde está, e assim o campo as carrega em círculos.</p>
      <p>Este capítulo soma um campo ao longo de um caminho. Uma <b>integral de linha</b> mede o trabalho que uma força realiza sobre algo que se move ao longo de uma curva. Alguns campos, os <b>conservativos</b>, só se importam com o ponto onde o caminho começa e onde termina. O <b>teorema de Green</b> troca uma integral de linha em torno de um laço por uma integral dupla sobre a região interna a ele.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "Partículas carregadas por F = ⟨−y, x⟩",
  },
  {
    kicker: '6.1', title: "Campos vetoriais", sub: "uma seta em cada ponto",
    body: `
      <p class="lede">Um <b>campo vetorial</b> no plano associa um vetor a cada ponto:</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>Para desenhar um, escolha uma grade de pontos e desenhe <b>F</b> em cada um, reduzido para que as setas não se choquem. Aqui <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Em (1, 0) ele vale ⟨0, 1⟩, para cima. Em (0, 2) vale ⟨−2, 0⟩, para a esquerda.</p>
      <p>Dois fatos são visíveis. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0, então toda seta é <b>perpendicular à reta que vem da origem</b>. E |<b>F</b>| = √(<i>x</i>² + <i>y</i>²), então as setas crescem com a distância.</p>
      <p>Uma <b>linha de fluxo</b> é um caminho cuja velocidade é sempre o campo: <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). Para este campo, as linhas de fluxo são círculos, e cada um leva 2π segundos por volta.</p>
      <p>Um <b>campo gradiente</b> é ∇<i>f</i> para alguma função <i>f</i>, como as setas de gradiente do Capítulo 4. A gravidade de Newton, <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³, é um deles, apontando para a massa e decaindo como 1/<i>r</i>².</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩ em uma grade",
  },
  {
    kicker: '6.2', title: "Integrais de linha de funções", sub: "somando f ao longo de uma curva",
    body: `
      <p class="lede">Para somar uma função <i>f</i> ao longo de uma curva <i>C</i>, corte a curva em pedaços curtos de comprimento Δ<i>s</i>, multiplique cada um por <i>f</i> naquele ponto e some. No limite, com <i>C</i> percorrida por <b>r</b>(<i>t</i>) para <i>a</i> ≤ <i>t</i> ≤ <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>Se <i>f</i> é uma altura, isto é a <b>área de uma cerca</b> sobre <i>C</i>. Tome <i>C</i> como o quarto de círculo <b>r</b> = ⟨2 cos <i>t</i>, 2 sen <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2, e <i>f</i> = 1 + <i>xy</i>/2. Então |<b>r</b>′| = 2 e <i>f</i> = 1 + sen 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>Com <i>f</i> = 1, a resposta é o comprimento da curva, π. A resposta não depende de como <i>C</i> é percorrida, nem do sentido, pois <i>ds</i> é sempre positivo.</p>
      <p>Integrar em relação a <i>dx</i> em vez de <i>ds</i> é diferente: aqui <i>dx</i> = −2 sen <i>t dt</i>, então ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3. Essa muda de sinal quando o sentido se inverte.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds é a área da cerca",
  },
  {
    kicker: '6.3', title: "Trabalho e integrais de linha de campos", sub: "a parte de F ao longo do caminho",
    body: `
      <p class="lede">Uma força <b>F</b> que move um objeto ao longo de <i>C</i> realiza trabalho. Só conta a parte de <b>F</b> ao longo do caminho, <b>F</b> · <b>T</b>, em que <b>T</b> é o vetor tangente unitário:</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>Também se escreve ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>. Tome <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ de (2, 0) a (0, 2) de duas maneiras.</p>
      <p><b>O arco</b> ⟨2 cos <i>t</i>, 2 sen <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sen² <i>t</i> + 4 cos² <i>t</i> = 4, então <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>A reta</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4, então <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>Mesmas extremidades, trabalhos diferentes. No arco, <b>F</b> aponta exatamente ao longo do caminho. Na reta, só uma parte dele aponta. Inverter um caminho inverte o sinal do trabalho.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "2π no arco, 4 na reta",
  },
  {
    kicker: '6.4', title: "Campos conservativos", sub: "só as extremidades importam",
    body: `
      <p class="lede">Se <b>F</b> = ∇φ para alguma função φ, o <b>potencial</b>, então <b>F</b> é <b>conservativo</b>. O <b>teorema fundamental das integrais de linha</b> diz que</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>logo o trabalho é o mesmo em <i>todo</i> caminho entre as mesmas extremidades, e é zero em qualquer laço fechado.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ é ∇(<i>xy</i>). De (0, 0) a (2, 1), todo caminho dá φ(2, 1) − φ(0, 0) = 2:</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>O teste.</b> Se ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ, então <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>. Numa região aberta sem buracos, ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> também basta. Para ⟨<i>y</i>, <i>x</i>⟩, ambos valem 1. Para o redemoinho ⟨−<i>y</i>, <i>x</i>⟩, valem −1 e 1, e por isso a seção 6.3 encontrou duas respostas.</p>
      <p>Para achar φ, integre <i>P</i> em <i>x</i>: ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). Então φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) deve ser igual a <i>Q</i> = <i>x</i>, logo <i>g</i> é uma constante.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "Três caminhos, uma subida",
  },
  {
    kicker: '6.5', title: "Teorema de Green", sub: "a borda, a partir do giro no interior",
    body: `
      <p class="lede">Seja <i>C</i> uma curva fechada simples percorrida em sentido <b>anti-horário</b>, em torno de uma região <i>D</i>. Então</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>O integrando é o <b>rotacional</b>: com que rapidez giraria uma pequena roda de pás em cada ponto. Os giros de células vizinhas se cancelam ao longo das bordas comuns, e só sobra a borda externa.</p>
      <p>Para o redemoinho ⟨−<i>y</i>, <i>x</i>⟩, <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 em todo lugar, e toda roda gira a 1 radiano por segundo. No disco de raio 2:</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>Diretamente: na circunferência, <b>F</b> · <b>r</b>′ = 4, vezes 2π, também dá 8π.</p>
      <p><b>Área a partir da borda.</b> Um campo com rotacional 1, como ½⟨−<i>y</i>, <i>x</i>⟩, dá área = ½∮ <i>x dy</i> − <i>y dx</i>. Para a elipse ⟨<i>a</i> cos <i>t</i>, <i>b</i> sen <i>t</i>⟩, o integrando é <i>ab dt</i>, então a área é π<i>ab</i>.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "Giro no interior, circulação em volta",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩ em pontos afastados de 0.6, desenhado com um quarto do seu comprimento. Cada seta forma ângulo reto com a reta que vem da origem.", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "Partículas que se movem com velocidade F. Elas percorrem círculos a 1 radiano por segundo, então cada volta leva 2π segundos, perto ou longe.", facts: s => [['time', `${f(s.field, 1)} s de ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C: o quarto de círculo ⟨2 cos t, 2 sen t⟩ de (2, 0) a (0, 2). Sua rapidez é |r′| = 2.", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "Uma cerca de altura f = 1 + xy/2 sobre C, construída conforme o mostrador avança. Sua área é ∫ f ds.", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["f aqui", f(M.FENCE(x, y))], ["área total", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "O redemoinho F = ⟨−y, x⟩, para referência.", facts: () => [['curl', '2']] },
  wArc: { text: "Ao longo do arco, F (azul) aponta exatamente ao longo do caminho, com |F| = 2 o tempo todo. A seta vermelha, F · T, é o F inteiro.", facts: s => [["trabalho até agora", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "Ao longo da reta, F (azul) está inclinado em relação ao caminho. Só a parte em preto, F · T = √2, realiza trabalho.", facts: s => [["trabalho até agora", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "O potencial φ = xy desenhado como uma superfície. Seu gradiente é ⟨y, x⟩ = F.", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "Três caminhos até (2, 1), cada um elevado até φ. O trabalho ao longo de um caminho é quanto sua cópia elevada sobe.", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "Início e fim. Trabalho = φ(fim) − φ(início), seja qual for o caminho.", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "O disco D de raio 2.", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "Rodas de pás no redemoinho. Cada uma gira a metade do rotacional, 1 radiano por segundo, igual em todo lugar.", facts: () => [["Q_x − P_y", '2'], ["∬ rot dA", '8π']] },
  gEdge: { text: "A borda, em sentido anti-horário. F · r′ = 4 em toda a volta, então a circulação é 4 · 2π.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};

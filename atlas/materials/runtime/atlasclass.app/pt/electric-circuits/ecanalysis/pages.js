// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Análise nodal e de malhas", sub: "duas maneiras sistemáticas de resolver qualquer circuito",
    body: `
      <p class="lede">A redução série-paralelo logo se esgota. A análise por tensões de nó e por correntes de malha sempre funciona: cada uma transforma um circuito em um conjunto de equações lineares, uma por incógnita, que pode ser resolvido à mão ou por computador.</p>
      <ul class="rules">
        <li><b>A análise por tensões de nó (nodal)</b> escolhe um nó de referência e resolve a tensão de cada um dos outros nós, usando a LKC em cada um.</li>
        <li><b>A análise por correntes de malha</b> dá a cada janela de um circuito planar uma corrente circulante e resolve para elas, usando a LKT em cada malha.</li>
      </ul>
      <p>O circuito da figura tem um nó desconhecido (vermelho, ${g(M.MEV)} V) e duas malhas (azul, ${g(M.MEI[0])} A e ${g(M.MEI[1])} A). Qualquer um dos conjuntos de incógnitas fornece todas as outras tensões e correntes do circuito pela lei de Ohm. O capítulo mostra cada método, seus casos especiais (uma fonte situada de forma incômoda entre duas incógnitas e as fontes dependentes) e como escolher entre eles.</p>
      <p>Simuladores de circuitos, como o SPICE, usam uma forma de análise nodal (análise nodal modificada) para resolver circuitos com milhares de nós.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "Um nó, ou duas malhas",
  },
  {
    kicker: '3.1', title: "O método das tensões de nó", sub: "LKC em todos os nós, menos um",
    body: `
      <p class="lede">A receita:</p>
      <ol class="rules">
        <li>Escolha um <b>nó de referência</b> (terra, 0 V), em geral aquele com mais ramos.</li>
        <li>Dê nome à tensão de cada um dos outros nós em relação a ele: <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, ….</li>
        <li>Em cada um desses nós escreva a LKC, expressando a corrente de cada resistor com as tensões dos nós: do nó <i>j</i> ao nó <i>k</i> através de <i>R</i> flui (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>.</li>
        <li>Resolva as equações.</li>
      </ol>
      <p>Na figura, as correntes que saem de cada nó pelos seus resistores são iguais à corrente da fonte que entra nele:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>Reunidas, as equações têm um padrão que vale a pena conhecer: na diagonal, a soma das condutâncias em cada nó; fora dela, menos a condutância que liga dois nós; à direita, a corrente da fonte que entra em cada nó.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>A solução dá <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b> e <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>. Confira no nó 1: ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. A corrente no resistor de ${N1.R2} Ω é ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A, indo do nó 2 para o nó 1.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "Dois nós desconhecidos",
  },
  {
    kicker: '3.2', title: "Fontes de tensão e supernós", sub: "quando uma fonte liga dois nós desconhecidos",
    body: `
      <p class="lede">Uma fonte de tensão ligada ao nó de referência simplesmente fixa a tensão desse nó, eliminando uma incógnita. Uma fonte de tensão <b>entre dois nós que não são de referência</b> é mais difícil: a corrente que passa por ela não pode ser escrita com a lei de Ohm, então a LKC em qualquer um dos nós isoladamente tem uma incógnita a mais.</p>
      <p>A solução é um <b>supernó</b>: desenhe uma fronteira em volta dos dois nós e da fonte, e escreva a LKC para a região inteira (a corrente da fonte fica dentro dela). A fonte fornece então a segunda equação:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>Substituindo <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>A corrente da fonte agora é fácil: ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A saem do seu terminal + por ${N2.R2} Ω, então ela fornece ${g(N2.Vs * -M.N2IS)} W. Dos ${N2.I} A da fonte de ${N2.I} A, ${g(M.N2V[0] / N2.R1)} A vão para ${N2.R1} Ω e ${g(-M.N2IS)} A seguem pela fonte de tensão.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "Um supernó",
  },
  {
    kicker: '3.3', title: "Fontes dependentes", sub: "mais uma equação: a variável de controle",
    body: `
      <p class="lede">Uma fonte dependente entra nas equações dos nós como uma independente, usando seu símbolo (aqui ${N3.beta}<i>i<sub>x</sub></i>). Depois, uma equação extra expressa a variável de controle em tensões de nó.</p>
      <p>Na figura, uma fonte de corrente controlada por corrente injeta ${N3.beta}<i>i<sub>x</sub></i> no nó 2, onde <i>i<sub>x</sub></i> é a corrente no primeiro resistor de ${N3.R1} Ω:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>Substituindo a equação de controle e resolvendo: <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A, de modo que a fonte dependente fornece ${g(N3.beta * M.N3IX)} A.</p>
      <p>Confira o nó 2: ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. Uma coisa muda com as fontes dependentes: a matriz de coeficientes deixa de ser simétrica, e o padrão organizado da “soma das condutâncias” de 3.1 não vale mais.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "Uma fonte dependente em uma análise nodal",
  },
  {
    kicker: '3.4', title: "O método das correntes de malha", sub: "LKT em cada janela",
    body: `
      <p class="lede">Uma <b>malha</b> é um laço sem nenhum outro laço dentro: uma janela de um desenho planar. Dê a cada malha uma corrente circulando nela (por hábito, no sentido horário). Um ramo compartilhado por duas malhas conduz a diferença de suas correntes.</p>
      <ol class="rules">
        <li>Atribua as correntes de malha <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, ….</li>
        <li>Escreva a LKT em cada malha, com a tensão de cada resistor como <i>R</i> vezes a corrente líquida que passa por ele.</li>
        <li>Resolva.</li>
      </ol>
      <p>No sentido horário na malha 1, a fonte de ${ME.V1} V é uma elevação; na malha 2 a fonte de ${ME.V2} V é percorrida entrando por − e saindo por +, também uma elevação:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>O espelho do padrão nodal: na diagonal, a resistência total em cada malha (${ME.R1 + ME.R2} e ${ME.R2 + ME.R3} Ω); fora dela, menos a resistência compartilhada (${ME.R2} Ω). A solução dá <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>.</p>
      <p>Os ${ME.R2} Ω compartilhados conduzem <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A para baixo, então o nó acima dele está em ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V. Na figura, o fluxo interno de carga se move com o dobro da velocidade do externo: ${g(M.MEI[0])} A contra ${g(M.MEI[1])} A.</p>
      <p>A análise de malhas exige um circuito planar, que possa ser desenhado sem fios se cruzando; a análise nodal funciona para qualquer circuito.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "Duas correntes de malha",
  },
  {
    kicker: '3.5', title: "Fontes de corrente e supermalhas", sub: "quando uma fonte fica entre duas malhas",
    body: `
      <p class="lede">Uma fonte de corrente na borda externa de uma malha fixa a corrente dessa malha. Uma fonte de corrente <b>compartilhada por duas malhas</b> tem uma tensão desconhecida sobre ela, então a LKT em qualquer uma das malhas tem uma incógnita a mais.</p>
      <p>O espelho do supernó é a <b>supermalha</b>: percorra as duas malhas juntas, pulando o ramo compartilhado, e deixe a fonte fornecer a outra equação.</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>A fonte aponta para cima, no sentido de <i>i</i><sub>2</sub> e contra <i>i</i><sub>1</sub>, daí <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>. Substituindo <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>Então as tensões dos nós de cima são ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V e ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V, e a tensão da própria fonte de corrente é ${g(M.SMV[0])} V.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "Uma supermalha",
  },
  {
    kicker: '3.6', title: "Escolhendo um método", sub: "conte as equações primeiro",
    body: `
      <p class="lede">Os dois métodos sempre dão a mesma resposta. Escolha o que tem menos equações.</p>
      <ul class="rules">
        <li><b>Nodal:</b> uma equação por nó que não é de referência, menos uma para cada fonte de tensão (cada uma fixa um nó ou liga dois).</li>
        <li><b>Malhas:</b> uma equação por malha, menos uma para cada fonte de corrente.</li>
      </ul>
      <p>O circuito de 3.4 tem duas malhas, mas só um nó desconhecido: com o fio de baixo como terra, a fonte de ${ME.V1} V fixa o nó da esquerda em ${ME.V1} V e a fonte de ${ME.V2} V (+ embaixo) fixa o da direita em ${g(M.MEV3)} V. Assim, a análise nodal precisa de uma equação, para o nó do meio <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>Ela concorda com o resultado das malhas: ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. Regras práticas: circuitos com muitas fontes de tensão ou muitos ramos em paralelo favorecem a análise nodal; circuitos com muitas fontes de corrente em caminhos em série, ou muitos elementos em série, favorecem a de malhas. Quando uma questão pede a tensão de um nó, a nodal chega direto; quando pede a corrente de um ramo, a de malhas muitas vezes chega.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "O mesmo circuito, dos dois jeitos",
  },
];

export const PLATES = {
  opCircuit: { text: "Uma fonte de 8 V e uma de 2 V, três resistores, duas janelas.", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "As correntes de malha circulam em cada janela.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "O único nó cuja tensão não é fixada por uma fonte.", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "Duas fontes de corrente alimentam dois nós ligados por 4 Ω.", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "As duas tensões de nó desconhecidas, cada uma medida a partir do terra.", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["corrente 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "O nó de referência. Toda tensão de nó é medida a partir dele.", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "Uma fonte de 8 V entre dois nós que não são de referência.", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "O supernó: a LKC para a região interna, onde a corrente da própria fonte se cancela.", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "Uma fonte de 16 V, três resistores e uma fonte de corrente controlada por corrente.", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `Uma FCCC: ${N3.beta} vezes a corrente i_x.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "A corrente de controle, expressa em tensões de nó.", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "O circuito de duas malhas.", facts: () => [["corrente em R₂", `${g(M.MER2)} A para baixo`]] },
  meCircuitLoops: { text: "Correntes de malha no sentido horário. Os 4 Ω compartilhados conduzem a diferença entre elas.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "Uma fonte de 2 A no ramo que as duas malhas compartilham.", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "As correntes de malha.", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "A supermalha: LKT pelo lado de fora, pulando a fonte de corrente.", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "Visão nodal: os nós externos são fixados pelas fontes.", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "A única incógnita.", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "Visão de malhas: duas janelas.", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "Duas correntes de malha, duas equações.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};

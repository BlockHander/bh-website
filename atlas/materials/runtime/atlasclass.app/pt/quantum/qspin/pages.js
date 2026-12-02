// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Spin e emaranhamento", sub: "momento angular sem rotação e correlações sem sinal",
    body: `
      <p class="lede">Em 1922, Otto Stern e Walther Gerlach enviaram átomos de prata através de um ímã cujo campo cresce de baixo para cima. Minúsculas agulhas de bússola em todas as inclinações deveriam ter se espalhado em uma linha. Os átomos chegaram em dois pontos, e em nenhum lugar entre eles.</p>
      <p>Os dois pontos são o <b>spin</b> do elétron: um momento angular que não é nada girando e que, ao longo de qualquer eixo, só pode ser +ħ/2 ou −ħ/2. Ele é descrito por apenas dois números, o que faz dele o sistema quântico mais simples que existe, um <b>qubit</b>.</p>
      <p>Este capítulo acompanha o spin do experimento de Stern–Gerlach à sua matemática (espinores, matrizes de Pauli, a esfera de Bloch), ao que ele faz em um campo magnético, ao que acontece quando as partículas são idênticas (o princípio de exclusão) e, por fim, a dois spins que compartilham um só estado: o <b>emaranhamento</b>, e a prova de Bell de que nenhuma teoria local pode copiá-lo.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "Dois pontos, não uma mancha",
  },
  {
    kicker: '7.1', title: "O experimento de Stern–Gerlach", sub: "um momento magnético que só é para cima ou para baixo",
    body: `
      <p class="lede">Um momento magnético μ em um campo que varia com a altura sente uma força ao longo do gradiente:</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>Um átomo de prata tem 47 elétrons; 46 formam pares e o último fica em um estado s (ℓ = 0), então o momento do átomo é o momento de spin desse elétron, μ<sub><i>z</i></sub> = ±μ<sub>B</sub>, onde μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T é o <b>magnéton de Bohr</b>.</p>
      <p><b>Exemplo.</b> Tome um gradiente de 10 T/cm (${M.AG.G} T/m), átomos a ${M.AG.v} m/s e ${M.AG.L * 100} cm de ímã. A força é μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N. Um átomo de prata (108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg) acelera a ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> durante <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs:</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>para cada lado: dois pontos separados por cerca de um quarto de milímetro, e é por isso que o experimento foi tão difícil de fazer. (A figura exagera a separação.)</p>
      <p>Stern e Gerlach tomaram o resultado como prova da “quantização espacial” das órbitas de Bohr. A leitura correta veio em 1925, quando Samuel Goudsmit e George Uhlenbeck propuseram que o próprio elétron carrega momento angular ħ/2: o <b>spin</b>, com número quântico <i>s</i> = ½, de modo que <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ com <i>m<sub>s</sub></i> = ±½ e |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "Para cima ou para baixo, nunca entre os dois",
  },
  {
    kicker: '7.2', title: "Espinores e matrizes de Pauli", sub: "dois números para um spin",
    body: `
      <p class="lede">Um estado de spin ½ é um <b>espinor</b>: duas amplitudes complexas, para cima e para baixo ao longo de <i>z</i>.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>As componentes do spin são <b>S</b> = (ħ/2)<b>σ</b>, com as matrizes de Wolfgang Pauli (1927):</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>Cada uma tem autovalores ±1, então cada componente mede ±ħ/2. Elas não comutam ([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), então nenhum spin tem <i>S<sub>x</sub></i> e <i>S<sub>z</sub></i> definidos ao mesmo tempo. Os autoestados de <i>S<sub>x</sub></i> são</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>A figura encadeia três ímãs. O primeiro mantém apenas o spin para cima ao longo de <i>z</i> (metade dos átomos). O segundo, ao longo de <i>x</i>, divide esses 50/50 e mantém +<i>x</i> (um quarto). Se os átomos ainda “lembrassem” de estar para cima ao longo de <i>z</i>, o terceiro ímã os mandaria todos para cima. Ele os divide igualmente de novo, um oitavo para cada lado: medir <i>S<sub>x</sub></i> apagou o valor de <i>S<sub>z</sub></i>, exatamente como diz o comutador.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "Medir x apaga z",
  },
  {
    kicker: '7.3', title: "O spin em um campo magnético", sub: "a esfera de Bloch e a precessão de Larmor",
    body: `
      <p class="lede">Salvo por uma fase global, todo espinor pode ser escrito com dois ângulos:</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>de modo que todo estado é um ponto de uma esfera, a <b>esfera de Bloch</b>, e é o spin para cima ao longo da direção (θ, φ). Para cima e para baixo ao longo de <i>z</i> são polos opostos; ±<i>x</i> ficam no equador. O spin da figura está inclinado de θ = ${M.BLOCH.th}°, então uma medição ao longo de <i>z</i> dá para cima com probabilidade cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}.</p>
      <p>Em um campo <b>B</b> ao longo de <i>z</i>, a energia é <i>H</i> = −γ<b>B</b>·<b>S</b> e o spin faz <b>precessão</b>: φ gira de modo constante enquanto θ permanece fixo, na frequência de Larmor</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>para um elétron e para um próton (em módulo; o elétron gira no outro sentido). As chances de para cima e para baixo nunca mudam; só a fase entre eles muda. Isso é a ressonância magnética: um aparelho de ressonância de hospital a 1.5 T faz os prótons da água oscilarem a ${(M.MRI[0] / 1e6).toFixed(1)} MHz e, a 3 T, a ${(M.MRI[1] / 1e6).toFixed(1)} MHz.</p>
      <p>Uma volta completa de 360° leva χ a −χ: um espinor precisa de 720° para voltar a si mesmo. O sinal é invisível em um spin isolado, mas aparece na interferência e foi medido com nêutrons em 1975.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "Um spin em precessão em torno de B",
  },
  {
    kicker: '7.4', title: "Dois spins e partículas idênticas", sub: "singleto, tripleto e o princípio de exclusão",
    body: `
      <p class="lede">Duas partículas de spin ½ têm quatro estados. Combinadas, formam um <b>tripleto</b> de spin total <i>S</i> = 1, simétrico na troca das duas, e um <b>singleto</b> <i>S</i> = 0, antissimétrico:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>Partículas idênticas não podem ser distinguidas nem em princípio, então trocá-las só pode mudar o estado por um sinal. Partículas com spin inteiro (fótons, átomos de hélio-4) são <b>bósons</b>: simétricas. As de spin semi-inteiro (elétrons, prótons, nêutrons) são <b>férmions</b>: antissimétricas. Para duas partículas em uma caixa, uma no estado 1 e outra no estado 2:</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>A antissimétrica se anula sempre que <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> (a diagonal da figura): férmions nunca são encontrados no mesmo lugar com o mesmo estado de spin e, se ambos estivessem no mesmo estado, ψ se anularia por completo. Esse é o <b>princípio de exclusão de Pauli</b> (1925), que constrói a tabela periódica e impede a matéria de colapsar. Os bósons fazem o oposto e se acumulam.</p>
      <p><b>Exemplo.</b> A chance de ambos estarem na metade esquerda da caixa é ¼ para partículas distinguíveis. Com a sobreposição ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}, ela é ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)} para bósons e ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} para férmions com o mesmo spin: uma atração e uma repulsão efetivas, sem força alguma.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "Férmions evitam a diagonal",
  },
  {
    kicker: '7.5', title: "Emaranhamento e o teorema de Bell", sub: "correlações que nenhuma teoria local consegue igualar",
    body: `
      <p class="lede">Envie os dois spins de um singleto em sentidos opostos. Nenhum tem uma direção de spin própria; só o par tem um estado. Medidos ao longo do mesmo eixo, os dois sempre discordam. Medidos com um ângulo θ entre eles:</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>Cada pessoa, sozinha, vê uma sequência aleatória 50/50, faça o que a outra fizer, então nenhuma mensagem pode ser enviada. Mas os registros, comparados depois, são correlacionados. Einstein, Podolsky e Rosen (1935) argumentaram que os resultados devem, portanto, estar fixados de antemão por “variáveis ocultas” que a teoria deixa de fora.</p>
      <p>John Bell (1964) mostrou que isso pode ser testado. Toda teoria local de variáveis ocultas obedece à <b>desigualdade CHSH</b> (1969), para duas configurações de cada lado:</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>A mecânica quântica, com <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°, dá quatro correlações de módulo 1/√2 e</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>Na figura, a curva vermelha se afasta do melhor que um modelo local simples consegue (azul, uma reta) em todo lugar, exceto em 0°, 90° e 180°. Os experimentos ficam do lado da mecânica quântica: Freedman e Clauser (1972), o grupo de Alain Aspect (1982), trocando as configurações enquanto os fótons estavam em voo, e, em 2015, três testes sem brechas (Delft, Viena, NIST). Aspect, John Clauser e Anton Zeilinger dividiram o Prêmio Nobel de 2022. (Com fótons, os ângulos são pela metade: polarizadores a 22.5° fazem o papel de 45°.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "A quântica vence qualquer modelo local",
  },
];

export const PLATES = {
  oven: { text: "Um forno quente de prata e uma fenda que molda os átomos em um feixe fino.", facts: () => [['atom', "prata, 108 u"]] },
  magnet: { text: "Um polo afiado sobre um com ranhura: o campo é muito mais forte perto da borda afiada, então varia com a altura.", facts: () => [["gradiente (exemplo)", "10 T/cm"]] },
  screen: { text: "A placa de vidro onde os átomos chegam.", facts: () => [] },
  classical: { text: "O que a física clássica prevê: momentos em todas as inclinações, desviados por todos os valores, de cima a baixo.", facts: () => [] },
  atoms: { text: "Átomos de prata em voo. Cada um é empurrado para cima ou para baixo pela mesma quantidade, ao acaso.", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "Onde chegam: dois pontos, spin para cima e spin para baixo, cada um com metade dos átomos.", facts: () => [["Sz", '±ħ/2'], ["separação (exemplo)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "Três ímãs de Stern–Gerlach: ao longo de z, ao longo de x e de novo ao longo de z.", facts: () => [] },
  blocks: { text: "Anteparos de feixe: o feixe para baixo do primeiro ímã e o feixe −x do segundo são descartados.", facts: () => [] },
  detectors: { text: "Os contadores após o último ímã: para cima e para baixo ao longo de z, iguais.", facts: () => [['each', "⅛ dos átomos"]] },
  beams: { text: "Os feixes, mais finos à medida que átomos são descartados: 1, ½, ¼ e depois ⅛ e ⅛.", facts: () => [["após z", '½'], ["após x", '¼'], ["após z", '⅛ + ⅛']] },
  seqatoms: { text: "Os átomos. Os que estavam para cima ao longo de z e depois em +x saem do último ímã para cima ou para baixo ao longo de z, ao acaso.", facts: () => [["P(para cima) no final", '0.5']] },
  sphere: { text: "A esfera de Bloch: cada ponto é o estado “spin para cima ao longo daquela direção”. Pontos opostos são spins opostos.", facts: () => [] },
  bfield: { text: "Um campo magnético ao longo de z.", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "O caminho do spin: um círculo com inclinação fixa. As chances de para cima e para baixo permanecem fixas enquanto ele gira.", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "A direção do spin na esfera, em precessão em torno de B na frequência de Larmor.", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "A chance de encontrar os dois em x₁ e x₂, para o estado simétrico: máxima ao longo da diagonal, onde estão juntos.", facts: () => [["ambos na metade esquerda", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "O mesmo para o estado antissimétrico: zero ao longo de toda a diagonal. Férmions idênticos com o mesmo spin nunca estão no mesmo lugar.", facts: () => [["ambos na metade esquerda", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "A reta x₁ = x₂ e um ponto deslizando sobre ela em cada superfície.", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "Uma fonte de pares de spin no estado singleto: spin total zero, então ao longo de qualquer eixo comum eles são opostos.", facts: () => [] },
  alice: { text: "O analisador de Alice, fixo ao longo de z. Seus resultados sozinhos são uma sequência aleatória 50/50.", facts: () => [['a', '0°']] },
  bob: { text: "O analisador de Bob, girando de 0° a 180° e voltando. Seus resultados sozinhos também são 50/50.", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "Um par de cada vez. Cada resultado (+ vermelho, − azul) é aleatório; comparados, eles concordam com probabilidade sen²(θ/2).", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "A correlação quântica E(θ) = −cos θ, com o ângulo atual marcado.", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "Um modelo local simples, em que cada partícula carrega instruções: uma reta. O teorema de Bell diz que nenhum modelo local alcança 2√2.", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["limite CHSH", '2']] } },
};

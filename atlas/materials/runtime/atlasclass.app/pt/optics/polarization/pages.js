// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Polarização", sub: "a direção em que a luz oscila",
    body: `
      <p class="lede">A luz é uma onda transversal: seu campo elétrico oscila em ângulo reto com a direção em que ela viaja. A direção em que oscila é sua polarização, invisível ao olho e presente em toda a tecnologia, dos óculos de sol a todas as telas LCD.</p>
      <p>Na figura, a luz não polarizada, oscilando em todas as direções, encontra dois polarizadores. O primeiro deixa passar metade dela, agora oscilando numa só direção. O segundo, girado de θ, deixa passar uma fração cos² θ dela; a 90° nada passa.</p>
      <p>Este capítulo dá nome aos estados de polarização e depois segue como a luz se polariza: através de um polarizador, por reflexão no ângulo de Brewster, num cristal que atrasa uma direção e por espalhamento no céu.</p>
`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "Luz através de dois polarizadores",
  },
  {
    kicker: '7.1', title: "Estados de polarização", sub: "linear, circular, elíptica",
    body: `
      <p class="lede">Qualquer campo ao longo do feixe é uma parte <i>y</i> mais uma parte <i>z</i>. Cada uma oscila na frequência da luz; o que importa é o quanto uma está atrás da outra, a fase φ.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 ou π:</b> as partes sobem e descem juntas, e o campo oscila de um lado para o outro ao longo de uma reta: polarização <b>linear</b>, aqui a ±45°.</li>
        <li><b>φ = ±π/2</b> com partes iguais: uma está no pico quando a outra é zero, e o campo gira com comprimento constante: polarização <b>circular</b>, com a ponta traçando uma hélice ao longo do feixe.</li>
        <li>Qualquer outro caso: <b>elíptica</b>, o caso geral.</li>
      </ul>
      <p>Na figura, φ dá uma volta completa e a vista frontal à direita passa pelos três. A luz do Sol ou de uma lâmpada é <b>não polarizada</b>: sua direção muda ao acaso rápido demais para acompanhar, então na média ela não tem direção preferida.</p>
`,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "O campo ao longo do feixe",
  },
  {
    kicker: '7.2', title: "Polarizadores e a lei de Malus", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">Um polarizador deixa passar a parte do campo ao longo do seu eixo de transmissão e absorve o resto. Os polarizadores de folha plástica de Edwin Land (de 1929) fazem isso com moléculas longas alinhadas numa só direção.</p>
      <p>A luz polarizada linearmente num ângulo θ com o eixo mantém a parte <i>E</i> cos θ, e a intensidade é proporcional ao quadrado do campo, então</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>Esta é a lei de Malus (Étienne-Louis Malus, 1809). A luz não polarizada, na média sobre todas as direções, perde exatamente metade no primeiro polarizador, pois a média de cos² θ é ½.</p>
      <p>Dois polarizadores a 90° não deixam passar nada. Coloque um terceiro entre eles a 45° e a luz volta a passar: ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}, um oitavo do original. Cada polarizador não apenas bloqueia; ele define uma nova direção. Uma tela LCD funciona assim: um cristal líquido entre polarizadores cruzados gira a direção da luz, ou não, pixel a pixel.</p>
`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "A lei de Malus",
  },
  {
    kicker: '7.3', title: "Polarização por reflexão", sub: "O ângulo de Brewster",
    body: `
      <p class="lede">A luz que se reflete no vidro ou na água se reflete de modo diferente para suas duas partes: <b>s</b>, o campo perpendicular ao plano de incidência, e <b>p</b>, o campo contido nele.</p>
      <p>Num certo ângulo, a parte p não se reflete de modo algum, e a luz refletida fica polarizada apenas em s. David Brewster o encontrou em 1815:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>Para o vidro (<i>n</i> = ${M.BR.n2.toFixed(2)}), θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°, para a água, ${M.TH_B_WATER.toFixed(1)}°. Nesse ângulo, os raios refletido e refratado fazem exatamente 90° entre si: o campo p no vidro teria de irradiar diretamente ao longo da direção refletida, o que uma carga oscilante não consegue fazer.</p>
      <p>Na figura, o ângulo varia de ${M.BR.lo}° a ${M.BR.hi}°. De frente, as duas partes refletem ${(M.R0 * 100).toFixed(0)}%; em θ<sub>B</sub>, p cai a 0 enquanto s é ${(f.Rs * 100).toFixed(1)}%. O brilho de uma estrada ou de um lago é em grande parte polarizado na horizontal por esse motivo, e por isso os óculos de sol polarizados têm o eixo de transmissão na vertical.</p>
`,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "O ângulo de Brewster",
  },
  {
    kicker: '7.4', title: "Birrefringência e lâminas de onda", sub: "uma direção mais lenta que a outra",
    body: `
      <p class="lede">Em alguns cristais, a luz polarizada ao longo de um eixo viaja mais devagar que ao longo do outro: o cristal tem dois índices de refração. Os da calcita são ${M.CC.no.toFixed(3)} e ${M.CC.ne.toFixed(3)}, tão diferentes que um bloco de calcita mostra duas imagens de tudo que se vê através dele.</p>
      <p>Uma lâmina fina cortada com os dois eixos atravessando o feixe faz a parte lenta ficar para trás por uma fase</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>Envie luz polarizada a 45° dos eixos, de modo que as duas partes sejam iguais. Uma <b>lâmina de quarto de onda</b> (Γ = π/2) a torna circular; uma <b>lâmina de meia onda</b> (Γ = π) a torna linear de novo, girada para a outra diagonal. A figura varia Γ de 0 a π e volta.</p>
      <p>O quartzo difere em apenas Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}, então uma lâmina de quarto de onda para a luz do sódio (${M.QZ.lam} nm) tem ${M.QUARTER.toFixed(1)} µm de espessura; na calcita teria ${M.QUARTER_CALCITE.toFixed(2)} µm, fina demais para fabricar. A polarização circular é como muitos óculos de cinema 3D enviam uma imagem diferente a cada olho.</p>
`,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "Uma lâmina de onda",
  },
  {
    kicker: '7.5', title: "Polarização por espalhamento", sub: "céus azuis, pores do sol vermelhos",
    body: `
      <p class="lede">A luz do Sol faz os elétrons de cada molécula de ar oscilarem ao longo do seu campo. Uma carga oscilante irradia em todas as direções, exceto ao longo da sua própria linha de movimento.</p>
      <p>As moléculas são muito menores que um comprimento de onda, então espalham proporcionalmente a 1/λ⁴ (Lord Rayleigh, 1871). A luz azul de 450 nm é espalhada ${M.BLUE_RED.toFixed(2)} vezes mais intensamente que a vermelha de 700 nm, e o céu brilha azul. (A luz solar tem menos violeta, e nossos olhos são menos sensíveis a ela, então o céu não é violeta.) No pôr do sol, a luz atravessa tanto ar que a maior parte do azul é espalhada no caminho, deixando o vermelho.</p>
      <p>Olhe para o céu a 90° do Sol: a luz que chega a você só poderia vir da oscilação perpendicular à sua linha de visão, então é fortemente polarizada. Na figura, a luz espalhada diretamente para cima oscila apenas ao longo de <i>z</i>. Gire os óculos de sol polarizados olhando para lá e o céu escurece; as abelhas leem esse padrão para se orientar.</p>
`,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "Espalhamento de Rayleigh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "A parte y do campo elétrico, uma onda cossenoidal ao longo do feixe.", facts: () => [] },
  eZ: { text: "A parte z, a mesma onda atrasada pela fase φ.", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "O campo total em cada ponto ao longo do feixe: as partes y e z somadas como setas.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "O feixe visto de frente: o caminho que a ponta do campo traça num ciclo. Uma reta, um círculo ou uma elipse.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "Luz não polarizada, com o campo oscilando em direções que mudam ao acaso.", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "O primeiro polarizador, com o eixo de transmissão na vertical. Ele deixa passar metade da luz não polarizada.", facts: () => [['passes', "½ I₀"]] },
  between: { text: "Luz entre os polarizadores: polarizada linearmente ao longo do primeiro eixo.", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "O segundo polarizador (o analisador), girado de θ em relação ao primeiro.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "A luz através dos dois: polarizada ao longo do segundo eixo, com intensidade ½ I₀ cos² θ.", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "A lei de Malus: a intensidade através dos dois polarizadores contra o ângulo entre eles.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `Vidro, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [["O ângulo de Brewster", deg(M.TH_B)]] },
  incident: { text: "Luz não polarizada chegando: partes s (saindo da página) e p (no plano da página) iguais.", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "A luz refletida. Sua parte p desaparece no ângulo de Brewster, deixando-a polarizada apenas em s.", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s refletido", pct(r.Rs)], ["p refletido", pct(r.Rp)]]; }) },
  refracted: { text: "A luz entrando no vidro, desviada para a normal pela lei de Snell.", facts: s => fx(s, 'brewster', c => [["ângulo de refração", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "A fração de luz s e p refletida do ar para o vidro em cada ângulo (as equações de Fresnel). A curva de p toca o zero no ângulo de Brewster.", facts: () => [['head-on', pct(M.R0)], ["p é zero em", deg(M.TH_B)]] },
  plate: { text: "Uma lâmina de onda: uma fatia de cristal birrefringente com seus dois eixos atravessando o feixe.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["espessura do quartzo", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "O eixo rápido (vermelho) e o eixo lento (azul). A luz polarizada ao longo do eixo lento fica para trás.", facts: () => [["quartzo, rápido", `n = ${M.QZ.no}`], ["quartzo, lento", `n = ${M.QZ.ne}`]] },
  inLight: { text: "Luz chegando, polarizada linearmente a 45° dos eixos.", facts: () => [] },
  outLight: { text: "Luz saindo: sua parte lenta atrasada por Γ.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "A luz saindo, vista de frente: uma reta em Γ = 0, um círculo com um quarto de onda, a outra diagonal com meia onda.", facts: () => [["quartzo de quarto de onda", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "Luz solar, não polarizada: seu campo ao longo de y e de z em partes iguais.", facts: () => [] },
  molecule: { text: "Uma molécula de ar, cerca de mil vezes menor que o comprimento de onda. Seus elétrons oscilam com o campo e irradiam.", facts: () => [] },
  scatterUp: { text: "A luz espalhada diretamente para cima. A oscilação em y não pode irradiar ao longo da sua própria linha, então só a parte z vem nessa direção: polarizada.", facts: () => [] },
  forward: { text: "O feixe que segue adiante, com um pouco do seu azul espalhado.", facts: () => [] },
  scatterPlot: { text: "O espalhamento de Rayleigh contra o comprimento de onda, comparado com a luz vermelha de 700 nm.", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};

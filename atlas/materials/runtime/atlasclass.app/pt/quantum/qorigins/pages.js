// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "A ideia quântica", sub: "energia em pacotes, partículas como ondas",
    body: `
      <p class="lede">Dispare elétrons contra duas fendas, um de cada vez. Cada um cai em um único ponto, como uma partícula deve fazer. Mas, depois de milhares, os pontos se acumularam em listras: o padrão de interferência de uma onda que passou pelas duas fendas ao mesmo tempo.</p>
      <p>Nenhuma imagem da vida cotidiana serve para isso. A física clássica separava o mundo em partículas, que têm posição, e ondas, que se espalham e interferem. Entre 1900 e 1927, uma série de experimentos mostrou que a luz e a matéria são as duas coisas, e nenhuma delas: viajam como ondas e são detectadas como partículas.</p>
      <p>Este capítulo acompanha essa série: os pacotes de energia de Planck, os fótons de Einstein, as ondas de matéria de de Broglie, as duas fendas que nos obrigam a somar <i>amplitudes</i> em vez de probabilidades e o princípio da incerteza que vem com descrever uma partícula por uma onda.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Elétrons, um de cada vez, formam listras",
  },
  {
    kicker: '1.1', title: "O quantum de Planck", sub: "o espectro do corpo negro e E = nhf",
    body: `
      <p class="lede">Um objeto quente brilha com um espectro que depende apenas de sua temperatura. Por volta de 1900, a física clássica não conseguia produzir essa curva.</p>
      <p>Trate a radiação em uma cavidade quente como ondas estacionárias, ou modos. O número de modos por unidade de comprimento de onda cresce como 1/λ<sup>4</sup>, e a estatística clássica dá a cada modo uma energia média <i>kT</i>. Juntos, eles dão a <b>lei de Rayleigh–Jeans</b>, que se ajusta nos comprimentos de onda longos e dispara ao infinito nos curtos, a “catástrofe do ultravioleta” (azul na figura).</p>
      <p>Em 1900, Max Planck encontrou a curva que se ajusta (vermelha) supondo que um modo de frequência <i>f</i> só pode conter energia em pacotes inteiros:</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>Ponderando cada <i>n</i> pelo fator de Boltzmann <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>, a energia média do modo passa a ser</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>Para <i>f</i> baixa, os pacotes são pequenos perto de <i>kT</i> e ⟨<i>E</i>⟩ → <i>kT</i>, a resposta clássica. Para <i>f</i> alta, um pacote custa mais do que o calor costuma conseguir fornecer, então o modo fica quase vazio e a curva cai.</p>
      <p><b>Exemplo.</b> A superfície do Sol está a cerca de ${M.SUN.T} K. Tome o modo em ${M.SUN.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>A física clássica daria a esse modo ${M.SUN_KT.toFixed(2)} eV, cerca de ${f(M.SUN_RATIO, 0)} vezes demais. O pico está em λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm (lei de Wien, <i>b</i> = ${sci(M.WIEN, 3)} m·K), no meio da faixa visível.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s é a <b>constante de Planck</b>. Desde 2019 ela é exata por definição: o quilograma agora é definido a partir dela.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "A curva de Planck e a clássica",
  },
  {
    kicker: '1.2', title: "Fótons", sub: "a luz é absorvida um quantum de cada vez",
    body: `
      <p class="lede">Em 1905, Einstein foi além de Planck: a própria luz vem em quanta, depois chamados de <b>fótons</b>, cada um com</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>O <b>efeito fotoelétrico</b> mostra isso. A luz arranca elétrons de um metal só acima de uma frequência limiar, por mais intensa que seja; acima dela, a energia dos elétrons mais rápidos cresce com a frequência e não com a intensidade. Um fóton dá toda a sua energia a um elétron, que precisa da <b>função trabalho</b> φ para escapar:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Exemplo.</b> Um metal com φ = ${eV(M.PE.phi)} em luz de ${M.PE.lam} nm: <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}, então <i>K</i><sub>max</sub> = ${eV(M.PE_K)} e os elétrons mais rápidos saem a ${sci(M.PE_V)} m/s. O limiar é <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, ou λ = ${f(M.PE_LAM0, 0)} nm. As medições de Millikan (1916) confirmaram que a inclinação da reta é <i>h</i>, para todo metal.</p>
      <p>Os fótons também carregam momento. Compton (1923) espalhou raios X em elétrons e descobriu que o comprimento de onda espalhado é maior por</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>que é exatamente o que dá uma colisão de bolas de bilhar quando o fóton carrega <i>p</i> = <i>h</i>/λ. Em θ = ${M.CO.th}°, o deslocamento é ${M.CO_SHIFT.toFixed(2)} pm: grande para um raio X de 0.07 nm, invisível para luz de 500 nm.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Nenhum elétron abaixo do limiar",
  },
  {
    kicker: '1.3', title: "Ondas de matéria", sub: "λ = h/p também para elétrons",
    body: `
      <p class="lede">Em 1924, Louis de Broglie propôs o inverso: se as ondas de luz carregam momento <i>p</i> = <i>h</i>/λ, então uma partícula com momento <i>p</i> tem comprimento de onda</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Um elétron acelerado do repouso por uma tensão <i>V</i> tem <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>), então λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm (<i>V</i> em volts).</p>
      <p>Em 1927, Clinton Davisson e Lester Germer, nos Bell Labs, apontaram elétrons de ${M.DG.V} eV para um cristal de níquel e os contaram em cada ângulo. As contagens tiveram pico em ${M.DG.th}°. As fileiras de átomos de níquel na superfície estão a ${M.DG.d} nm uma da outra, e uma rede de espaçamento <i>d</i> envia seu primeiro pico onde <i>d</i> sen θ = λ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>Eles concordam em ${f(100 * M.DG_ERR, 1)}%. No mesmo ano, G. P. Thomson enviou elétrons através de películas finas de metal e viu anéis de difração. Davisson e Thomson dividiram o Prêmio Nobel de 1937.</p>
      <p>Por que não vemos isso no dia a dia? Uma bola de beisebol de ${M.BALL.m} kg a ${M.BALL.v} m/s tem λ = ${sci(M.BALL_LAM)} m, umas 10<sup>19</sup> vezes menor que um próton. Os efeitos ondulatórios só importam quando λ é comparável aos tamanhos ao redor: para elétrons em átomos, eles são tudo.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "Elétrons se difratam em um cristal",
  },
  {
    kicker: '1.4', title: "Duas fendas, um elétron", sub: "some as amplitudes e depois eleve ao quadrado",
    body: `
      <p class="lede">Envie elétrons contra duas fendas tão devagar que haja no máximo um no aparelho. Cada um cai em um ponto. Mesmo assim, os pontos formam franjas claras e escuras. Claus Jönsson fez isso pela primeira vez com elétrons através de fendas reais em 1961; em 1989, uma equipe da Hitachi liderada por Akira Tonomura registrou as franjas se formando, um elétron de cada vez.</p>
      <p>Se cada elétron passasse por uma fenda ou pela outra, o padrão seria a soma dos dois padrões de fenda única, |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>, sem franjas escuras (azul). Em vez disso, a mecânica quântica dá a cada caminho uma <b>amplitude</b>, um número complexo, soma as amplitudes e só então eleva ao quadrado:</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>O último termo é a interferência: onde as duas amplitudes chegam fora de passo, ele cancela os outros, e nenhum elétron jamais cai ali.</p>
      <p><b>Exemplo.</b> Elétrons de ${M.SL.V} eV têm λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm. Com fendas a ${f(M.SL.d * 1e6, 1)} μm uma da outra e um anteparo a ${f(M.SL.D, 1)} m, as franjas claras ficam espaçadas de</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>Ponha um detector nas fendas para saber por onde cada elétron passou, e as franjas desaparecem: o padrão passa a ser |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>. Conhecer o caminho remove uma das amplitudes da soma.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "Amplitudes se somam; probabilidades não",
  },
  {
    kicker: '1.5', title: "O princípio da incerteza", sub: "um pacote estreito precisa de muitos comprimentos de onda",
    body: `
      <p class="lede">Uma única onda de número de onda <i>k</i> tem momento exato <i>p</i> = ħ<i>k</i> (ħ = <i>h</i>/2π) e se espalha por todo o espaço. Para fazer uma partícula que está em algum lugar, some ondas de <i>k</i> diferentes: elas se reforçam em uma região e se cancelam nas outras, formando um <b>pacote de ondas</b>.</p>
      <p>Quanto mais estreito o pacote, maior o intervalo de <i>k</i> de que ele precisa (a figura aperta e relaxa um). Para um pacote gaussiano, as duas dispersões (desvios padrão) se multiplicam exatamente em ½: σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. Qualquer outra forma é pior. Como <i>p</i> = ħ<i>k</i>, este é o <b>princípio da incerteza</b> de Heisenberg (1927; Kennard provou esta forma exata no mesmo ano):</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>Não é um limite dos nossos instrumentos. Uma partícula com posição definida e momento definido não existe, assim como uma onda não pode ter um único comprimento de onda e estar em um só lugar.</p>
      <p><b>Exemplo.</b> Um elétron confinado a σ<sub><i>x</i></sub> = ${M.UN.dx} nm, cerca do tamanho de um átomo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Só o confinamento custa cerca de um elétron-volt de energia cinética: a escala da química. É por isso que um elétron não pode cair no núcleo. Comprimi-lo mais aumenta sua energia cinética mais rápido do que diminui sua energia potencial.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "Estreito em x, largo em k",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `Um canhão de elétrons: elétrons acelerados por ${M.SL.V} V, enviados tão devagar que só um está a caminho por vez.`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "Duas fendas. Cada uma dá ao elétron um caminho até o anteparo, e cada caminho tem a própria amplitude.", facts: () => [["espaçamento d", `${f(M.SL.d * 1e6, 1)} μm`], ["espaçamento das franjas", `${M.SL_DY.toFixed(1)} μm a ${M.SL.D.toFixed(1)} m`]] },
  screen: { text: "O anteparo, de frente. Cada elétron cai em um ponto; onde ele cai é aleatório, com probabilidade |ψ₁ + ψ₂|².", facts: s => [["elétrons até agora", `${M.dualN(s.c)}`]] },
  pattern: { text: "Vermelho: |ψ₁ + ψ₂|², o padrão que os elétrons formam, com franjas escuras onde as amplitudes se cancelam. Azul: |ψ₁|² + |ψ₂|², o que partículas passando por uma fenda ou pela outra dariam.", facts: () => [["termo de interferência", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "A faixa visível, de 400 a 700 nm. Abaixo de cerca de 4000 K, a maior parte da luz de um corpo negro é infravermelha.", facts: () => [] },
  planck: { text: "A lei de Planck: cada modo contém quanta inteiros hf. Os modos de alta frequência custam mais do que o calor pode fornecer, então a curva cai. Cinza: o mesmo a 4000 K.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "A lei de Rayleigh–Jeans: cada modo recebe kT e o número de modos cresce como 1/λ⁴, então ela prevê potência ilimitada nos comprimentos de onda curtos.", facts: () => [["média por modo", 'kT'], ["a 500 nm, 5800 K", `${M.SUN_RATIO.toFixed(0)} × o de Planck`]] },
  peak: { text: "O pico, em λmax = b/T: ele se desloca para comprimentos de onda menores quando a temperatura aumenta.", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `Um metal limpo com função trabalho φ = ${M.PE.phi.toFixed(2)} eV, a menor energia que arranca um de seus elétrons.`, facts: () => [["limiar f₀", `${sci(M.PE_F0)} Hz`], ["maior λ", nm(M.PE_LAM0)]] },
  light: { text: "A luz chegando como fótons, cada um com energia hf. Um feixe mais intenso traz mais fótons, não fótons maiores.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Elétrons arrancados um por fóton, com até hf − φ de energia cinética. Abaixo do limiar, nenhum.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "nenhum liberado"]]; } },
  kgraph: { text: "K_max em função da frequência: uma reta de inclinação h, a mesma para todo metal. Ela cruza o eixo em f₀ e, prolongada, encontra o eixo K em −φ.", facts: () => [["inclinação h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `Um cristal de níquel. Suas fileiras de átomos na superfície, a ${M.DG.d} nm uma da outra, atuam como uma rede para ondas com esse comprimento de onda aproximado.`, facts: () => [["espaçamento das fileiras d", `${M.DG.d} nm`]] },
  beam: { text: `Elétrons acelerados por ${M.DG.V} V, atingindo o cristal de frente.`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "Quantos elétrons saem em cada ângulo (esquemático; a distância do ponto de impacto é a contagem). Um pico em 50°, onde as ondas de fileiras vizinhas chegam em fase.", facts: () => [["pico em", `${M.DG.th}°`], ["d sen θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["λ de de Broglie", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "O detector, movido de ângulo em ângulo para contar os elétrons espalhados.", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "O pacote: a parte real de ψ (vermelho) dentro de seu envelope |ψ| (cinza). Ele é a soma das ondas abaixo.", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "As ondas de que o pacote é feito, uma barra por onda: sua amplitude em função do número de onda k = p/ħ.", facts: s => [["centro k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "A dispersão do pacote na posição e a dispersão no número de onda. Aperte uma e a outra se alarga: o produto delas permanece ½.", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};

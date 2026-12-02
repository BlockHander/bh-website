// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O átomo", sub: "de um núcleo a órbitas quantizadas e ondas de matéria",
    body: `
      <p class="lede">Em 1900, ninguém sabia como era um átomo por dentro. Em trinta anos, cinco experimentos construíram o quadro: um núcleo minúsculo e pesado; luz emitida apenas em comprimentos de onda bem definidos; níveis de energia; elétrons que perdem energia apenas em porções fixas; e elétrons que se difratam como ondas.</p>
      <p>A figura mostra o modelo de Bohr de 1913, a ponte entre eles. O elétron gira em torno do próton apenas em certas órbitas, com energias <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>. Ao saltar de <i>n</i> = 3 para <i>n</i> = 2, ele emite um fóton de ${f(M.EX3_E, 2)} eV: a linha vermelha do hidrogênio, em ${f(M.EX3_L, 0)} nm.</p>
      <p>O modelo de Bohr não é a palavra final, e a mecânica quântica substitui suas órbitas por funções de onda. Mas ele acerta exatamente as energias do hidrogênio e mostra como as ideias se encaixam.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "Um elétron cai de n = 3 para n = 2",
  },
  {
    kicker: '5.1', title: "O núcleo", sub: "Espalhamento de Rutherford",
    body: `
      <p class="lede">J. J. Thomson imaginava o átomo como uma esfera de carga positiva com elétrons espalhados dentro dela. Então, em 1909, Geiger e Marsden dispararam partículas alfa contra uma folha de ouro com algumas centenas de átomos de espessura. Quase todas passaram direto, mas cerca de 1 em 8000 voltou com um desvio de mais de 90°.</p>
      <p>Uma carga espalhada não faz isso. Rutherford mostrou em 1911 que os resultados só se ajustam se toda a carga positiva, e quase toda a massa, estiver em um <b>núcleo</b> minúsculo. Uma alfa que passa com parâmetro de impacto <i>b</i> é repelida ao longo de uma hipérbole e desviada de um ângulo θ, com</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>em que <i>d</i> é a distância de aproximação máxima frontal, onde toda a energia cinética virou energia potencial elétrica.</p>
      <p><b>Exemplo.</b> Uma alfa de ${M.RU.K} MeV (carga 2<i>e</i>) indo direto contra o ouro (<i>Z</i> = ${M.RU.Z}). Com <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>Logo, o núcleo tem menos de 30 fm de diâmetro (o do ouro tem cerca de ${f(M.RU.R, 0)} fm de raio), contra um átomo com cerca de 0.14 nm de diâmetro: umas 20,000 vezes menor. Uma alfa apontada a menos de <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm do centro é desviada em mais de 90°.</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "A maioria das alfas passa; poucas voltam",
  },
  {
    kicker: '5.2', title: "Espectros de linhas", sub: "a fórmula de Rydberg",
    body: `
      <p class="lede">Um gás quente de um único elemento não brilha com a curva suave de Planck. Ele emite luz em poucos comprimentos de onda bem definidos, sua impressão digital, e absorve exatamente os mesmos da luz que o atravessa. As linhas visíveis do hidrogênio estão em ${BAL.map(l => f(l, 1)).join(', ')} nm.</p>
      <p>Em 1885, Balmer encontrou o padrão; Rydberg o generalizou. Toda linha do hidrogênio se ajusta a</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>com números inteiros <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>. Cada <i>n<sub>f</sub></i> dá uma série: <i>n<sub>f</sub></i> = 1 é a série de Lyman, no ultravioleta; 2, a série de Balmer, no visível; 3, a série de Paschen, no infravermelho. À medida que <i>n<sub>i</sub></i> cresce, as linhas se aglomeram em direção a um limite.</p>
      <p><b>Exemplo.</b> A primeira linha de Balmer, <i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>A série de Balmer termina em <i>n<sub>i</sub></i> → ∞: λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm. Números inteiros em uma fórmula para a luz eram uma pista de que algo no átomo é contado.</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "Três séries, cada uma se aglomerando em um limite",
  },
  {
    kicker: '5.3', title: "O modelo de Bohr", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">Um elétron em órbita sofre aceleração e, classicamente, deveria irradiar, descrever uma espiral e colapsar no próton em cerca de 10<sup>−11</sup> s. Bohr simplesmente proibiu isso. Seus postulados: o elétron se move apenas em órbitas nas quais seu momento angular é um número inteiro de ħ = <i>h</i>/2π; nelas ele não irradia; e só emite ou absorve um fóton ao saltar entre elas, com <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>.</p>
      <p>Combinando <i>mvr</i> = <i>n</i>ħ com a força de Coulomb <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>O estado fundamental tem <i>n</i> = 1, 13.6 eV abaixo de um elétron livre em repouso: essa é a energia de ionização do hidrogênio. Nele, o elétron se move a 2.19 × 10<sup>6</sup> m/s, cerca de <i>c</i>/137.</p>
      <p><b>Exemplo.</b> Um salto de <i>n</i> = 3 para <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>A fórmula de Bohr é a de Rydberg, com <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> deduzido em vez de ajustado. Ela falha para átomos com mais de um elétron, e as próprias órbitas se mostraram erradas; as energias sobrevivem na mecânica quântica.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "Órbitas em n²a₀, níveis em −13.6/n²",
  },
  {
    kicker: '5.4', title: "O experimento de Franck–Hertz", sub: "níveis de energia, por colisão",
    body: `
      <p class="lede">Os espectros mostram os níveis por meio da luz. Em 1914, James Franck e Gustav Hertz os encontraram lançando elétrons contra átomos.</p>
      <p>Elétrons de um cátodo quente são acelerados através de vapor de mercúrio em direção a uma grade com tensão <i>V</i>. Depois da grade, uma pequena tensão reversa faz voltar qualquer elétron que sobrou com energia insuficiente, de modo que a corrente na placa conta os elétrons que chegam com energia de sobra.</p>
      <p>Conforme <i>V</i> aumenta, a corrente aumenta, até <i>V</i> chegar a ${M.FH.ex} V. Então ela cai bruscamente: elétrons com ${M.FH.ex} eV agora podem ceder exatamente essa energia a um átomo de mercúrio, levando-o ao primeiro estado excitado, e ficam sem nada. Em ${(2 * M.FH.ex).toFixed(1)} V eles podem fazer isso duas vezes, em ${(3 * M.FH.ex).toFixed(1)} V, três vezes. Colisões com menos energia são elásticas: um átomo de mercúrio aceita ${M.FH.ex} eV ou nada.</p>
      <p>Os átomos excitados então decaem e emitem luz ultravioleta em</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>que é a forte linha de 253.7 nm do mercúrio. A mesma diferença de energia, vista por colisão e por luz.</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "Quedas a cada 4.9 volts",
  },
  {
    kicker: '5.5', title: "Ondas de matéria", sub: "λ = h/p",
    body: `
      <p class="lede">Se a luz, uma onda, vem em partículas, talvez as partículas também sejam ondas. Em 1924, Louis de Broglie propôs que toda partícula tem um comprimento de onda</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Isso explica a regra de Bohr: uma órbita é permitida quando um número inteiro de comprimentos de onda cabe ao longo dela, 2π<i>r</i> = <i>n</i>λ, o que, com λ = <i>h</i>/<i>mv</i>, é exatamente <i>mvr</i> = <i>n</i>ħ. Em qualquer outra órbita, a onda interferiria consigo mesma e se anularia.</p>
      <p>Para um elétron acelerado por <i>V</i> volts, <i>p</i> = √(2<i>meV</i>) e λ = 1.226 nm/√<i>V</i>.</p>
      <p><b>Exemplo.</b> Em 1927, Davisson e Germer apontaram elétrons de ${M.DG.V} eV para um cristal de níquel e encontraram uma forte reflexão em ${M.DG.th}°. O comprimento de onda previsto é</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>Tratando as fileiras da superfície (<i>d</i> = ${M.DG.d} nm) como uma rede de difração, o pico exige <i>d</i> sen θ = λ: (${M.DG.d})(sen ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm. Elétrons se difratam.</p>
      <p>Uma bola de beisebol arremessada (0.145 kg a 40 m/s) tem λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m: pequeno demais para qualquer efeito ondulatório aparecer. As ondas de matéria só importam na escala dos átomos, onde são o objeto da mecânica quântica.</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "Elétrons como ondas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "Um núcleo de ouro, desenhado enormemente ampliado: seu raio é de cerca de 7 fm, e ele contém 79 prótons e 118 nêutrons.", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "O círculo da aproximação máxima frontal: onde uma alfa de 7.7 MeV para e volta.", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "Partículas alfa disparadas com diferentes parâmetros de impacto. Quanto mais certeira a mira, mais brusco o desvio.", facts: () => [["b para 90°", `${f(M.EX1_B90, 1)} fm`], ["b para 162°", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "O átomo de Thomson espalha a carga, então nenhuma alfa seria desviada por mais do que uma fração de grau.", facts: () => [] },
  lyman: { text: "A série de Lyman: saltos para n = 1, todos no ultravioleta.", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "A série de Balmer: saltos para n = 2. Suas quatro primeiras linhas são visíveis.", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "A série de Paschen: saltos para n = 3, no infravermelho.", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "As órbitas de Bohr n = 1, 2, 3, com raios a₀, 4a₀, 9a₀.", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "O próton, o núcleo do hidrogênio.", facts: () => [] },
  electron: { text: "O elétron, em um estado estacionário: momento angular nħ, sem radiação.", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "O fóton do salto 3 → 2: a linha Hα.", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "Os níveis de energia do hidrogênio, Eₙ = −13.6 eV / n². Zero é um elétron livre em repouso.", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "Cátodo, vapor de mercúrio, grade em +V e uma placa mantida um pouco abaixo da grade.", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "Um elétron atravessando o tubo. Sua energia aumenta com a distância até que ele possa excitar um átomo.", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "Átomos de mercúrio, atingidos onde o elétron tem apenas 4.9 eV.", facts: () => [["primeiro estado excitado", `${M.FH.ex} eV`]] },
  uv: { text: "Os fótons ultravioleta que os átomos excitados emitem.", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "Corrente na placa em função da tensão na grade: picos separados por 4.9 V, cada um seguido de uma queda brusca.", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "Uma onda de de Broglie ao redor de uma órbita, com n comprimentos de onda inteiros. Só estas cabem sem se anular.", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "A superfície de um cristal de níquel.", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "Elétrons acelerados por 54 V.", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "A intensidade espalhada em função do ângulo (desenhada como gráfico polar): um pico em 50°, como prevê a difração de uma onda de 0.167 nm.", facts: () => [['θ', `${M.DG.th}°`], ["d sen θ", `${M.DG_LX.toFixed(3)} nm`]] },
};

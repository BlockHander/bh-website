// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "A luz como partículas", sub: "corpos negros, fotoelétrons, raios X e Compton",
    body: `
      <p class="lede">Em 1900, a luz era uma onda: ela se difrata, interfere e obedece às equações de Maxwell. Então um punhado de experimentos se recusou a se encaixar. Cada um foi explicado por uma ideia estranha: a energia da luz vem em porções, os <b>fótons</b>, cada um carregando</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>com a constante de Planck <i>h</i> = 6.626 × 10<sup>−34</sup> J·s. Em unidades atômicas, <i>hc</i> = ${M.HC.toFixed(0)} eV·nm: um fóton violeta de ${M.EX2.lam} nm carrega ${f(M.EX2_E, 2)} eV.</p>
      <p>A figura segue as evidências em ordem: o brilho de objetos quentes, elétrons arrancados de um metal, os raios X e seu corte nítido, raios X quicando em elétrons como bolas de bilhar e fótons se transformando em matéria.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "A luz arranca elétrons de um metal",
  },
  {
    kicker: '4.1', title: "Radiação de corpo negro", sub: "Os quanta de Planck",
    body: `
      <p class="lede">Todo objeto brilha com um espectro determinado por sua temperatura. Um absorvedor perfeito, um <b>corpo negro</b>, brilha com uma curva universal. Corpos mais quentes são mais brilhantes em todos os comprimentos de onda, e seu pico se desloca para comprimentos de onda menores: a <b>lei de Wien</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>A potência total por área cresce com <i>σT</i><sup>4</sup> (Stefan–Boltzmann, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>Exemplo.</b> A superfície do Sol está a ${M.SUN_T} K, então seu pico fica em ${f(M.SUN_PEAK, 0)} nm, no azul-esverdeado, e ele emite ${sci(M.SUN_FLUX)} W por metro quadrado. Sua pele, a ${M.BODY_T} K, tem pico em ${f(M.BODY_PEAK, 2)} μm, no infravermelho, que é o que as câmeras térmicas enxergam.</p>
      <p>A física clássica divide a energia igualmente entre todos os modos da luz em uma cavidade quente. Comprimentos de onda curtos têm infinitos modos, então ela prevê um brilho que cresce sem limite em direção ao ultravioleta (a curva cinza): a <b>catástrofe do ultravioleta</b>. Em 1900, Planck encontrou a curva certa supondo que a energia só é trocada em quanta <i>hf</i>. Um quantum de comprimento de onda curto custa mais do que a energia térmica <i>kT</i> disponível, então esses modos mal são excitados, e a curva se inverte.</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "A curva de Planck e a catástrofe do ultravioleta",
  },
  {
    kicker: '4.2', title: "O efeito fotoelétrico", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">A luz incidindo sobre um metal limpo arranca elétrons. Três fatos derrubam o modelo ondulatório: abaixo de uma <b>frequência limiar</b> nenhum elétron sai, por mais intensa que seja a luz; a energia máxima dos elétrons depende da frequência, não do brilho; e eles saem de imediato, mesmo com luz fraca.</p>
      <p>A explicação de Einstein, de 1905: cada fóton cede toda a sua energia <i>hf</i> a um elétron, que precisa gastar pelo menos a <b>função trabalho</b> φ para escapar:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>Luz mais intensa significa mais fótons, portanto mais elétrons, mas não mais rápidos. O potencial de corte <i>V</i><sub>corte</sub> que detém os elétrons mais rápidos mede <i>K</i><sub>max</sub>. Em um gráfico contra <i>f</i>, é uma reta de inclinação <i>h</i> para todo metal: a medida de <i>h</i> feita por Millikan em 1916.</p>
      <p><b>Exemplo.</b> O sódio tem φ = ${M.NA.phi} eV. Seu limiar é <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, ou λ = ${f(M.L0, 0)} nm. Luz violeta de ${M.EX2.lam} nm:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>O potencial de corte é ${f(M.EX2_K, 2)} V, e os elétrons mais rápidos saem a ${sci(M.EX2_V, 1)} m/s. Luz vermelha de 650 nm (1.91 eV) não libera nenhum.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax cresce com a frequência, não com o brilho",
  },
  {
    kicker: '4.3', title: "Raios X", sub: "o efeito fotoelétrico ao contrário",
    body: `
      <p class="lede">Em um tubo de raios X, elétrons acelerados por uma tensão <i>V</i> colidem com um alvo metálico. Ao frear, eles emitem raios X, um espectro contínuo chamado <i>bremsstrahlung</i>, “radiação de freamento”, com linhas nítidas dos átomos do alvo por cima.</p>
      <p>O espectro termina bruscamente em um comprimento de onda mínimo. É ali que um elétron cede toda a sua energia cinética <i>eV</i> a um único fóton:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>Exemplo.</b> A ${M.EX3.kv} kV, λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, ou ${f(M.EX3_L * 1000, 1)} pm. Aumente a tensão e o corte se desloca para comprimentos de onda menores; as linhas do cobre (K<sub>α</sub> em ${M.CU.ka} nm) ficam onde estão, pois pertencem ao átomo.</p>
      <p>Os comprimentos de onda dos raios X são comparáveis ao espaçamento entre os átomos, então um cristal age como uma rede de difração. Raios refletidos por planos sucessivos, separados por <i>d</i>, percorrem um caminho extra de 2<i>d</i> sen θ e se reforçam quando ele é um número inteiro de comprimentos de onda: a <b>lei de Bragg</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>O K<sub>α</sub> do cobre em sal de cozinha (<i>d</i> = ${M.NACL.d} nm) reflete em θ = ${f(M.BRAGG, 1)}° na primeira ordem e ${f(M.BRAGG2, 1)}° na segunda.</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "Um corte nítido em hc/eV",
  },
  {
    kicker: '4.4', title: "O efeito Compton", sub: "fótons carregam quantidade de movimento",
    body: `
      <p class="lede">Em 1923, Arthur Compton espalhou raios X em elétrons fracamente ligados do grafite e descobriu que os raios X espalhados tinham comprimento de onda maior, por um valor que depende apenas do ângulo. Ondas não fazem isso. Bolas de bilhar fazem.</p>
      <p>Trate o raio X como um fóton de quantidade de movimento <i>h</i>/λ colidindo com um elétron em repouso e conserve a energia e a quantidade de movimento relativísticas (capítulo 3). O resultado:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>Exemplo.</b> Raios X do molibdênio com λ = ${M.EX4.lam} pm, espalhados em ${M.EX4.th}°, saem com ${f(M.EX4_L2, 1)} pm. Sua energia cai de ${f(M.EX4_E, 2)} keV para ${f(M.EX4_E2, 2)} keV; o elétron recua com os outros ${f(M.EX4_K, 2)} keV.</p>
      <p>O deslocamento nunca passa de 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm, e por isso é invisível para a luz: diante de um comprimento de onda de 500 nm, é uma parte em 100,000. (A figura desenha a variação do comprimento de onda muito maior que a real.)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "Um fóton quica em um elétron",
  },
  {
    kicker: '4.5', title: "Produção e aniquilação de pares", sub: "luz em matéria, e de volta",
    body: `
      <p class="lede">Um raio gama com energia suficiente, passando perto de um núcleo, pode desaparecer e deixar em seu lugar um elétron e sua antipartícula, o <b>pósitron</b>. O pósitron tem a massa do elétron e a carga oposta, então, em um campo magnético, os dois se curvam em sentidos opostos (Anderson o descobriu assim, em 1932).</p>
      <p>O fóton precisa fornecer as duas energias de repouso, então o limiar é</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>Exemplo.</b> Um raio gama de ${f(M.EX5.E, 2)} MeV produz um par com ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV de energia cinética entre os dois.</p>
      <p>O núcleo é necessário. Um fóton tem <i>E</i> = <i>pc</i>, mas qualquer par de partículas com massa tem <i>E</i> &gt; <i>pc</i>: no espaço vazio, energia e quantidade de movimento não podem ser conservadas ao mesmo tempo. O núcleo absorve a quantidade de movimento extra e tão pouca energia que ela pode ser ignorada.</p>
      <p>O inverso também acontece. Um pósitron lento encontra um elétron e ambos desaparecem em dois raios gama de ${f(M.ANN_E, 0)} keV cada um, que se afastam em sentidos opostos para que a quantidade de movimento total continue zero. Os tomógrafos PET localizam um marcador detectando esses pares de fótons.</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "Um raio gama se torna um elétron e um pósitron",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "A faixa visível, de 0.38 a 0.75 μm. Uma estrela perto de 6000 K tem o pico dentro dela.", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "A curva de Planck a 4000, 5000 e 6000 K. Cada uma fica acima das mais frias em todos os comprimentos de onda.", facts: () => [["pico, 4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["pico, 6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "A lei de Planck na temperatura atual, em escala para que o pico de 6000 K seja 1.", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "A lei de Rayleigh–Jeans, a resposta da física clássica. Certa em grandes comprimentos de onda, absurda nos curtos: ela cresce sem limite.", facts: () => [["cresce como", '1/λ⁴']] },
  wien: { text: "O caminho que o pico traça quando a temperatura muda: λmax T = 2.898 × 10⁻³ m·K.", facts: () => [["Sol", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "Uma superfície limpa de sódio. Um elétron precisa da função trabalho para escapar.", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "Fótons da frequência atual. Sua energia é hf, qualquer que seja o brilho.", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "Fotoelétrons, um para cada fóton absorvido. Os mais rápidos têm Kmax = hf − φ.", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "nenhum emitido"]]; } },
  kline: { text: "Kmax em função da frequência: uma reta de inclinação h, que cruza o zero no limiar f₀ e se estende até −φ.", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "O espectro de um tubo com alvo de cobre: bremsstrahlung, mais as linhas Kα e Kβ do cobre.", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "O menor comprimento de onda que o tubo pode produzir: toda a energia cinética eV de um elétron em um fóton.", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "Sal de cozinha: íons de sódio e cloreto em planos separados por 0.282 nm.", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "Dois raios refletidos por planos vizinhos. O de baixo percorre 2d sen θ a mais (azul), e eles se reforçam quando isso é um número inteiro de comprimentos de onda.", facts: () => [['λ', `${M.CU.ka} nm`], ["θ, primeira ordem", `${f(M.BRAGG, 1)}°`], ["θ, segunda ordem", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "Um fóton de raio X incidente.", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "O fóton espalhado, com comprimento de onda maior (a variação está desenhada muito maior que a real).", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "O elétron, arremessado com a quantidade de movimento e a energia que o fóton perdeu.", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "O deslocamento Compton em função do ângulo: zero para a frente, 2.43 pm a 90°, 4.85 pm para trás.", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "Um núcleo pesado. Ele absorve a quantidade de movimento que um fóton sozinho não consegue dar a um par, e quase nenhuma energia.", facts: () => [] },
  gamma: { text: "Um fóton de raio gama, acima do limiar de produção de pares.", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "O elétron (azul) e o pósitron (vermelho), curvando-se em sentidos opostos em um campo magnético que entra na página e espiralando para dentro ao perder energia.", facts: () => [["energia de repouso, cada um", `${M.ME} MeV`], ["K compartilhada", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "Um pósitron lento encontra um elétron. Ambos desaparecem em dois fótons, em sentidos opostos.", facts: () => [["cada fóton", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};

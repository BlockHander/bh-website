// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "Capítulo 20", title: "Efeito estufa", sub: "radiação que entra, radiação que sai",
    body: `
<p class="lede">A luz do Sol atravessa o ar e aquece o solo. O solo aquecido, por sua vez, brilha no infravermelho, e boa parte desse brilho nunca chega ao espaço: alguns gases do ar o absorvem e devolvem parte dele para baixo.</p>
<p>Na figura, as bolinhas vermelhas são a luz do Sol que chega; as azuis são o infravermelho, que sobe da superfície, é retido na camada de ar e reemitido para cima e para baixo. A superfície acaba mais quente do que seria sem ar nenhum, em cerca de ${f(Ea.Tobs - M.T_BARE, 0)} K.</p>
<p>Este capítulo, para o IB Physics, constrói esse quadro a partir de suas partes: como todo corpo quente irradia, as leis da radiação do corpo negro, a emissividade e o albedo, a luz do Sol que chega à Terra, o balanço de energia do planeta, como os gases de efeito estufa absorvem o infravermelho e o que acontece quando se acrescentam mais deles.</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "A luz solar entra, o infravermelho fica retido",
  },
  {
    kicker: "B.2 · IB Physics", title: "Radiação térmica e corpos negros", sub: "tudo que é quente brilha",
    body: `
<p class="lede">Todo objeto acima do zero absoluto emite radiação eletromagnética. Suas partículas carregadas vibram com a agitação térmica, e cargas aceleradas irradiam. Isso é a <b>radiação térmica</b>.</p>
<p>Os objetos mais quentes emitem mais e em comprimentos de onda menores. A boca de um fogão a algumas centenas de kelvin brilha só no infravermelho, que você sente mas não vê; aquecida mais, brilha em vermelho fosco e depois em laranja. As pessoas, o solo e os oceanos, perto de 300 K, emitem quase só no infravermelho.</p>
<p>Os objetos também absorvem a radiação que incide sobre eles. Um <b>corpo negro</b> é um objeto ideal que absorve <i>toda</i> a radiação que incide sobre ele, em todos os comprimentos de onda, sem refletir nada. É também o melhor emissor possível: a uma dada temperatura, nenhuma superfície irradia mais. A radiação que ele emite depende só da sua temperatura, não do material de que é feito.</p>
<p>Um pequeno furo na parede de uma cavidade fechada é praticamente um corpo negro. A luz que entra quica lá dentro e é um pouco absorvida a cada reflexão antes de achar o furo de novo.</p>
<p><b>Exemplo.</b> Se a parede interna absorve metade da luz a cada reflexão, depois de ${M.CAV.bounces} reflexões a fração que resta é (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, cerca de ${f(100 * M.CAV_LEFT)}%. Quase nada volta a sair: o furo parece preto. Aqueça a cavidade e o furo brilha com uma radiação definida só pela temperatura da parede.</p>
<p>O Sol é quase um corpo negro a cerca de ${S.T} K. A superfície da Terra, a cerca de ${Ea.Tobs} K, se comporta como um no infravermelho.</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "Uma cavidade aprisiona um raio de luz",
  },
  {
    kicker: "B.2 · IB Physics", title: "A lei de Stefan–Boltzmann", sub: "a potência varia com a quarta potência da temperatura",
    body: `
<p class="lede">A potência total que um corpo negro irradia, em todos os comprimentos de onda, é proporcional à sua área de superfície e à quarta potência da sua temperatura absoluta:</p>
<div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
<p><i>L</i> é a potência emitida (para uma estrela, a sua <b>luminosidade</b>), <i>A</i> a sua área de superfície, <i>T</i> em kelvin, e σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> é a <b>constante de Stefan–Boltzmann</b>. A quarta potência cresce rápido: dobre a temperatura e a potência sobe 2<sup>4</sup> = 16 vezes.</p>
<p><b>Exemplo.</b> Uma esfera preta de raio ${f(M.BALL.r * 100)} cm é mantida a ${M.BALL.hi} K. A sua área é 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m², então</p>
<div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
<p>A ${M.BALL.lo} K, metade da temperatura, ela irradia ${f(M.BALL_P_LO)} W, um dezesseis avos.</p>
<p><b>Exemplo.</b> O Sol tem raio de ${sci(S.R)} m e temperatura de superfície de ${S.T} K:</p>
<div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
<p>Um objeto também absorve a radiação do ambiente. Um corpo negro a <i>T</i> em um ambiente a <i>T</i><sub>s</sub> perde potência a uma taxa líquida de σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>), que é zero quando as duas temperaturas são iguais.</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "O dobro da temperatura, dezesseis vezes a potência",
  },
  {
    kicker: "B.2 · IB Physics", title: "A lei do deslocamento de Wien", sub: "corpos mais quentes têm o pico em comprimentos de onda menores",
    body: `
<p class="lede">Um corpo negro não irradia igualmente em todos os comprimentos de onda. O seu espectro sobe de quase nada nos comprimentos de onda curtos até um pico e depois cai em uma longa cauda.</p>
<p>À medida que a temperatura sobe, a curva cresce em todos os comprimentos de onda (a sua área, a potência total por metro quadrado, é σ<i>T</i><sup>4</sup>) e o seu pico se desloca para comprimentos de onda menores. A <b>lei do deslocamento de Wien</b> dá o pico:</p>
<div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
<p><b>Exemplo.</b> O Sol, a ${S.T} K:</p>
<div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
<p>Isso fica no meio da faixa visível, e a maior parte da potência do Sol está entre o ultravioleta próximo e o infravermelho próximo: radiação de <b>onda curta</b>.</p>
<p>A superfície da Terra, a ${Ea.Tobs} K, tem o pico em 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm, bem dentro do infravermelho: radiação de <b>onda longa</b>. Os dois espectros mal se sobrepõem, e é dessa diferença que depende o efeito estufa.</p>
<p>Lido no sentido inverso, o pico dá a temperatura. Uma estrela cujo espectro tem o pico em ${f(M.STAR_LMAX * 1e9, 0)} nm tem <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K: branco-azulada.</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "Espectros de corpo negro",
  },
  {
    kicker: "B.2 · IB Physics", title: "Emissividade e albedo", sub: "as superfícies reais emitem menos e refletem um pouco",
    body: `
<p class="lede">As superfícies reais não são corpos negros perfeitos. Dois números dizem quanto elas ficam aquém: a emissividade, para o que emitem, e o albedo, para o que refletem.</p>
<p>A <b>emissividade</b> <i>e</i> é a potência que uma superfície irradia dividida pela potência que um corpo negro de mesma área irradiaria à mesma temperatura. Ela vai de 0 a 1 (1 para um corpo negro), e a lei de Stefan–Boltzmann passa a ser</p>
<div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
<p><b>Exemplo.</b> A ${M.EM.T} K, um corpo negro irradia σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}; um corpo cinza com <i>e</i> = ${f(M.EM.e, 2)} irradia ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}. Um bom absorvedor é um bom emissor: uma superfície que absorve bem um comprimento de onda também o emite bem.</p>
<p>O <b>albedo</b> α é a fração da radiação que incide sobre uma superfície e é espalhada (refletida) de volta, e não absorvida:</p>
<div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
<table class="data">
<tr><th>superfície</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
<tr><th>albedo (típico)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
</table>
<p><b>Exemplo.</b> ${M.ALB.I} W/m² de luz do Sol incidem sobre neve fresca: ela espalha ${f(M.SURF[0].a * M.ALB.I, 0)} W/m² e absorve só ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m². No oceano, absorve ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m².</p>
<p>O albedo da Terra, em média sobre o planeta todo e o ano, é de cerca de ${f(al, 2)}. As nuvens, o gelo e a neve o aumentam; os oceanos e as florestas o diminuem. Ele muda com as estações, a cobertura de nuvens e a latitude.</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "Quatro superfícies, quatro albedos",
  },
  {
    kicker: "B.2 · IB Physics", title: "A constante solar", sub: "a potência do Sol, espalhada sobre uma esfera",
    body: `
<p class="lede">O Sol envia a sua potência igualmente em todas as direções. A uma distância <i>d</i>, ela se espalha sobre uma esfera de área 4π<i>d</i><sup>2</sup>, então a <b>intensidade</b> (potência por unidade de área, também chamada de brilho aparente) é</p>
<div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
<p>Esta é uma lei do inverso do quadrado. Ao dobro da distância, a mesma potência atravessa quatro vezes a área: um quarto da intensidade.</p>
<p>A <b>constante solar</b> <i>S</i> é a intensidade da luz do Sol à distância média da Terra ao Sol, ${sci(S.d, 3)} m, sobre uma superfície voltada para o Sol, acima da atmosfera:</p>
<div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
<p>Ela não é exatamente constante: a emissão do Sol varia cerca de 0.1% ao longo do seu ciclo de 11 anos, e a distância da Terra, cerca de 3% ao longo do ano.</p>
<p><b>Exemplo.</b> Marte orbita a ${sci(M.MARS_D, 2)} m. A intensidade da luz do Sol ali é de ${f(M.S_MARS, 0)} W/m², ${f(M.S_MARS / M.S0, 2)} da da Terra: (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "A lei do inverso do quadrado",
  },
  {
    kicker: "B.2 · IB Physics", title: "Luz solar sobre uma esfera que gira", sub: "um disco a intercepta, uma esfera a reparte",
    body: `
<p class="lede">A Terra intercepta a luz do Sol pela sua seção transversal, um disco de área π<i>R</i><sup>2</sup>: a sombra que ela projeta. Mas ela gira, e essa energia é dividida por toda a sua superfície, uma esfera de área 4π<i>R</i><sup>2</sup>, quatro vezes maior.</p>
<p>Então a intensidade média da luz do Sol, calculada sobre toda a superfície e sobre o dia e a noite, é um quarto da constante solar:</p>
<div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
<p>O lado da noite não recebe nada, os polos recebem a luz do Sol de forma oblíqua e o ponto sob o Sol recebe os ${f(M.S0, 0)} W/m² inteiros; ${f(M.S_MEAN, 0)} W/m² é a média.</p>
<p>Dessa, uma fração α é espalhada diretamente de volta ao espaço pelas nuvens, pelo gelo e pela superfície. O que a Terra absorve, por metro quadrado da sua superfície, é</p>
<div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
<p><b>Exemplo.</b> A Terra inteira (<i>R</i> = ${sci(Ea.R, 2)} m) intercepta <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W de luz do Sol.</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "O disco e a esfera",
  },
  {
    kicker: "B.2 · IB Physics", title: "O balanço de energia da Terra", sub: "o que entra é igual ao que sai",
    body: `
<p class="lede">A temperatura de um planeta se estabiliza onde a potência que ele absorve do Sol é igual à potência que irradia para o espaço. Se estiver frio demais, ele irradia menos do que absorve e esquenta; se estiver quente demais, irradia mais e esfria.</p>
<p>Por metro quadrado de superfície, a luz do Sol absorvida (1 − α)<i>S</i>/4 deve ser igual ao infravermelho emitido <i>e</i>σ<i>T</i><sup>4</sup>:</p>
<div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
<p><b>Exemplo.</b> Trate a Terra como um corpo negro (<i>e</i> = 1) sem atmosfera, mas com o mesmo albedo:</p>
<div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
<p>Isso é ${f(M.T_BARE - 273, 0)} °C: o planeta inteiro congelado. A temperatura média medida da superfície é de cerca de ${Ea.Tobs} K (${Ea.Tobs - 273} °C), ${f(Ea.Tobs - M.T_BARE, 0)} K mais quente. A diferença é o efeito estufa da atmosfera.</p>
<p>Uma superfície a ${Ea.Tobs} K irradia σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}, muito mais que os ${W2(M.S_ABS)} absorvidos. O modelo se equilibra se a <b>emissividade efetiva</b> da Terra, vista do espaço, for ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}: só essa fração do infravermelho da superfície escapa.</p>
<p>O albedo também importa: uma Terra que não refletisse nada ficaria a ${f(M.T_NOALB, 0)} K neste modelo.</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "Absorvida em relação à emitida",
  },
  {
    kicker: "B.2 · IB Physics", title: "Como os gases de efeito estufa absorvem o infravermelho", sub: "moléculas que vibram na frequência certa",
    body: `
<p class="lede">O nitrogênio e o oxigênio, 99% do ar seco, deixam o infravermelho passar direto. Alguns gases presentes em pequenas quantidades o absorvem com intensidade: o vapor de água, o dióxido de carbono, o metano, o óxido nitroso e o ozônio. São os <b>gases de efeito estufa</b>.</p>
<p>Os átomos de uma molécula são unidos por ligações que se comportam como molas, então a molécula tem frequências naturais de vibração: estiramento e dobramento. A radiação infravermelha é um campo elétrico oscilante. Se a sua frequência coincide com uma frequência natural da molécula, e a vibração move carga (muda o dipolo elétrico da molécula), o campo excita a vibração em <b>ressonância</b> e o fóton é absorvido.</p>
<p>A molécula excitada então reemite um fóton da mesma frequência, em uma direção aleatória, ou passa a energia às moléculas vizinhas em colisões, aquecendo o ar. De um jeito ou de outro, o infravermelho que ia para o espaço é desviado.</p>
<p>O N<sub>2</sub> e o O<sub>2</sub> são dois átomos idênticos: estirá-los não move carga, então eles não conseguem absorver desse modo.</p>
<p><b>Exemplo.</b> A vibração de dobramento do dióxido de carbono corresponde a um infravermelho de comprimento de onda ${f(M.CO2_LAM * 1e6)} µm:</p>
<div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
<p>${f(M.CO2_LAM * 1e6, 0)} µm fica perto do pico da emissão da Terra (${f(M.LMAX_EARTH * 1e6)} µm), e a luz do Sol, com pico em ${f(M.LMAX_SUN * 1e9, 0)} nm, quase não tem nada ali. Os gases absorvem em bandas espalhadas pelo infravermelho; entre ${f(M.WINDOW[0], 0)} e ${f(M.WINDOW[1])} µm fica a <b>janela atmosférica</b>, por onde escapa a maior parte da radiação da superfície.</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "Ressonância em uma molécula de CO₂",
  },
  {
    kicker: "B.2 · IB Physics", title: "O efeito estufa", sub: "o ar devolve parte do calor para baixo",
    body: `
<p class="lede">A atmosfera é quase transparente à radiação de onda curta do Sol, mas absorve boa parte do infravermelho de onda longa vindo do solo. Essa diferença mantém a superfície quente.</p>
<ul><li>A luz do Sol atravessa o ar e é absorvida pela superfície, que esquenta.</li>
<li>A superfície emite infravermelho. Os gases de efeito estufa absorvem a maior parte dele.</li>
<li>Eles reemitem infravermelho em todas as direções: um pouco para cima, em direção ao espaço, um pouco de volta para baixo, para a superfície.</li>
<li>A superfície agora recebe luz do Sol <i>e</i> infravermelho do ar, então esquenta até irradiar o bastante para equilibrar os dois.</li></ul>
<p><b>Exemplo.</b> A ${Ea.Tobs} K, a superfície emite ${W2(M.OUT_OBS)}. Em equilíbrio, só os ${W2(M.S_ABS)} absorvidos do Sol podem sair pelo topo da atmosfera. Neste modelo simples (sem convecção, evaporação nem luz do Sol absorvida no ar), a superfície precisa receber ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² de volta da atmosfera.</p>
<p><b>Um modelo de uma camada.</b> Suponha que o ar absorvesse <i>todo</i> o infravermelho da superfície e irradiasse σ<i>T</i><sub>a</sub><sup>4</sup> para cima e para baixo. No topo, σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m², então <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K. Na superfície, σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, o dobro, então</p>
<div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
<p>O ar real deixa passar um pouco de infravermelho pela janela, então a superfície real, a ${Ea.Tobs} K, fica entre ${f(M.T_BARE, 0)} K e ${f(M.T_ONE, 0)} K. Sem o efeito estufa natural, a Terra estaria congelada.</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "A luz solar entra, o infravermelho sobe e volta",
  },
  {
    kicker: "B.2 · IB Physics", title: "O efeito estufa intensificado", sub: "mais gás, uma superfície mais quente",
    body: `
<p class="lede">A atividade humana está acrescentando gases de efeito estufa ao ar mais depressa do que os processos naturais os removem. Isso reforça o efeito natural: o <b>efeito estufa intensificado</b>.</p>
<ul><li><b>Dióxido de carbono</b>: a queima de carvão, petróleo e gás; a fabricação de cimento; o desmatamento.</li>
<li><b>Metano</b>: a pecuária, os arrozais, os aterros, os vazamentos de poços e tubulações de gás.</li>
<li><b>Óxido nitroso</b>: os fertilizantes nitrogenados.</li></ul>
<p>Antes da indústria, o ar tinha cerca de ${M.CO2_PRE} partes por milhão de CO<sub>2</sub> (medidas em bolhas de ar presas em testemunhos de gelo). Em Mauna Loa, a média foi de ${f(M.KEELING[0][1], 0)} ppm em ${M.KEELING[0][0]} e de ${f(M.CO2_NOW, 0)} ppm em ${M.KEELING[M.KEELING.length - 1][0]}: ${f(100 * M.CO2_RISE, 0)}% acima do nível pré-industrial.</p>
<p>Mais gás absorvente significa que o infravermelho que chega ao espaço vem de um ar mais alto e mais frio, então escapa menos: por um tempo, a Terra absorve mais do que emite. Ela esquenta até o infravermelho que sai voltar a igualar a luz do Sol absorvida.</p>
<p><b>Exemplo.</b> No modelo de balanço, suponha que a emissividade efetiva caia ${f(M.E_DROP, 2)}, de ${f(M.E_EFF, 3)} para ${f(M.E_EFF - M.E_DROP, 3)}, com os mesmos ${f(M.S_ABS, 0)} W/m² absorvidos:</p>
<div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
<p>cerca de ${f(M.T_DROP - Ea.Tobs, 1)} K mais quente. As retroalimentações o alteram ainda mais: o ar mais quente retém mais vapor de água, ele próprio um gás de efeito estufa; o gelo e a neve que derretem diminuem o albedo, então mais luz do Sol é absorvida. As duas amplificam o aquecimento.</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "Dióxido de carbono em alta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "Uma caixa fechada com um pequeno furo. A luz que entra é um pouco absorvida a cada reflexão antes de achar o caminho de saída, então o furo absorve quase tudo: um corpo negro.", facts: () => [["refletida de volta para fora", "quase nenhum"], ["o que ela emite depende", "apenas da sua temperatura"]] },
  ray: { text: `Um raio entrando no furo. A parede interna fosca absorve metade do que a atinge a cada reflexão.`, facts: () => [["reflexões desenhadas", `${M.CAV.bounces}`], ["resta depois delas", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "Aquecidas, as paredes irradiam, e o que sai do furo é radiação de corpo negro: o seu espectro é definido só pela temperatura.", facts: () => [["o Sol", `quase um corpo negro a ${S.T} K`]] },
  sphere: { text: `Uma esfera preta de raio ${f(M.BALL.r * 100)} cm, com a temperatura variando entre ${M.BALL.lo} K e ${M.BALL.hi} K.`, facts: s => [['T', K(M.ballT(s.c))], ["área 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "A potência que ela irradia, σAT⁴. As setas crescem com a quarta potência da temperatura.", facts: s => [["L agora", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`a ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`a ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "Potência por metro quadrado contra temperatura: σT⁴. Cada duplicação de T a multiplica por 16.", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "A faixa de comprimentos de onda que o olho consegue ver, de 0.38 µm (violeta) a 0.75 µm (vermelho).", facts: () => [["o pico do Sol", `${f(M.LMAX_SUN * 1e9, 0)} nm, dentro dela`]] },
  fixed: { text: "Espectros de corpo negro a 4000, 5000 e 6000 K, desenhados na mesma escala. A curva mais quente é mais alta em todos os comprimentos de onda.", facts: () => M.PL.fixed.map(T => [`pico a ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "Um corpo negro cuja temperatura sobe e desce. Mais quente: a curva inteira sobe e o seu pico se move para a esquerda.", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "O comprimento de onda do pico de intensidade, pela lei de Wien: λmáx = 2.9 × 10⁻³ m K / T.", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmax T", "2.9 × 10⁻³ m K"]] },
  light: { text: `A mesma luz do Sol sobre quatro superfícies. As bolinhas que voltam são a parte espalhada, o albedo; o resto é absorvido.`, facts: () => [["incidente em cada uma", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: albedo ${s.a.toFixed(2)}. A barra abaixo é a parte absorvida.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `Um corpo negro a ${M.EM.T} K: emissividade 1, o máximo que uma superfície pode irradiar a essa temperatura.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `Um corpo cinza à mesma temperatura de ${M.EM.T} K com emissividade ${f(M.EM.e, 2)}: ele irradia essa fração da potência de um corpo negro.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "O Sol, irradiando a sua potência igualmente em todas as direções.", facts: () => [['luminosity', `${sci(S.L)} W`], ["temperatura da superfície", `${S.T} K`]] },
  fronts: { text: "A potência do Sol atravessando esferas de raio crescente. A mesma potência sobre uma área maior: uma intensidade menor.", facts: () => [['I', 'L/4πd²']] },
  square: { text: "Os raios que atravessam um quadrado à distância d atravessam quatro quadrados do mesmo tamanho a 2d: um quarto da intensidade.", facts: () => [["a d", 'I'], ["a 2d", 'I/4'], ["a 3d", 'I/9']] },
  earth: { text: "A Terra girando sob a luz do Sol. O dia e a noite dividem o que a metade iluminada recebe.", facts: () => [["constante solar S", W2(M.S0)], ["média sobre a esfera, S/4", W2(M.S_MEAN)]] },
  disc: { text: "A sombra da Terra: a área πR² que bloqueia a luz do Sol, um quarto da superfície da esfera, 4πR².", facts: () => [["potência interceptada", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "A Terra com o seu albedo mas sem atmosfera, posta a uma temperatura de teste para ver para que lado ela iria.", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `A luz do Sol em média sobre a esfera, S/4. ${f(100 * al, 0)}% é espalhado (o albedo); o resto é absorvido.`, facts: () => [['S/4', W2(M.S_MEAN)], ["absorvida, (1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "O infravermelho emitido pela superfície, σT⁴ para um corpo negro. Ele cresce rápido com a temperatura.", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "Potência absorvida por metro quadrado. Não depende da temperatura do planeta.", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "Potência emitida por metro quadrado por um corpo negro à temperatura T.", facts: () => [["a 255 K", W2(M.power(255))], [`a ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "Onde as curvas se cruzam: absorvida é igual a emitida. Sem atmosfera, a Terra se estabilizaria aqui.", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "A diferença entre o absorvido e o emitido à temperatura de teste: a potência líquida. Abaixo do equilíbrio ela entra e o planeta esquenta; acima, sai e ele esfria.", facts: s => [['T', K(M.balT(s.c))], ["saldo de entrada", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O. Na sua vibração de dobramento, o carbono se move para um lado e os oxigênios para o outro, então o dipolo elétrico da molécula oscila: ela pode absorver infravermelho nessa frequência.", facts: () => [["ressonância de flexão", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N. Dois átomos idênticos: estirar a ligação não move carga, então o infravermelho passa direto.", facts: () => [["absorve infravermelho?", 'no']] },
  photons: { text: "Fótons de infravermelho vindos do solo. Um que coincide com a vibração é absorvido, a molécula vibra com mais força e um fóton é reemitido em uma direção aleatória.", facts: () => [["energia do fóton hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `O infravermelho que uma superfície a ${Ea.Tobs} K emite, contra o comprimento de onda, com pico perto de ${f(M.LMAX_EARTH * 1e6, 0)} µm.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "As principais bandas de absorção dos gases de efeito estufa (aproximadas). Entre elas, a janela atmosférica deixa a radiação escapar.", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "A superfície absorve a luz do Sol e o infravermelho do ar e irradia como um corpo negro perto de 288 K.", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "A atmosfera: quase transparente à luz do Sol, mas os seus gases de efeito estufa absorvem a maior parte do infravermelho e o reemitem, para cima e para baixo.", facts: () => [["de volta à superfície", W2(M.BACK)], ["uma camada opaca daria", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "A luz do Sol de onda curta atravessa o ar até a superfície.", facts: () => [["absorvida, por m²", W2(M.S_ABS)]] },
  irPaths: { text: "Infravermelho de onda longa: sobe da superfície, é absorvido no ar e reemitido nos dois sentidos. Um pouco escapa diretamente pela janela.", facts: () => [["a superfície emite", W2(M.OUT_OBS)], ["chega ao espaço", W2(M.S_ABS)]] },
  space: { text: "O topo da atmosfera. Em equilíbrio, o que sai daqui é igual à luz do Sol absorvida.", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "Média anual de CO₂ no Observatório de Mauna Loa, no Havaí, medida continuamente desde 1958 (NOAA).", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "O nível antes da indústria, a partir de bolhas de ar antigo presas no gelo da Antártida.", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`aumento de ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "Uma coluna de ar. À medida que o CO₂ se acumula, mais infravermelho da superfície é absorvido e parte é reemitida para baixo.", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "A superfície esquenta até o infravermelho que sai voltar a equilibrar a luz do Sol absorvida.", facts: () => [["e cai 0.01", `T sobe ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};

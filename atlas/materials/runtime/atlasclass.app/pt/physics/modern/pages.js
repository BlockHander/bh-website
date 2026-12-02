// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "Capítulo 19", title: "Física moderna", sub: "fótons, átomos e núcleos",
    body: `
      <p class="lede">Por volta de 1900, a luz e os átomos deixaram de se comportar como a física das ondas e das partículas dizia que deveriam. A luz mostrou chegar em pacotes de energia. O elétron em um átomo mostrou ocupar apenas certos níveis. Os núcleos mostraram se desfazer em momentos aleatórios.</p>
      <p>Na figura, o elétron de um átomo de hidrogênio cai do nível 3 para o nível 2. Ele perde ${f(M.dE(3, 2), 2)} eV, e essa energia sai como um único fóton de comprimento de onda ${f(M.lamOf(M.dE(3, 2)), 0)} nm: luz vermelha. Todo átomo de hidrogênio em qualquer lugar do universo emite exatamente essa cor, e é assim que os astrônomos encontram hidrogênio nas estrelas.</p>
      <p>Este capítulo segue essa ideia da luz até o núcleo: fótons e ondas de matéria, os níveis de energia do átomo e os espectros que eles produzem, o brilho dos objetos quentes, a luz arrancando elétrons de um metal, fótons colidindo com elétrons e o próprio núcleo, que libera energia quando se divide, se funde ou decai.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "Um elétron desce um nível",
  },
  {
    kicker: '19.1', title: "Teoria quântica e dualidade onda–partícula", sub: "a luz vem em fótons, a matéria tem comprimento de onda",
    body: `
      <p class="lede">A luz é uma onda: ela sofre difração e interferência. Mas é absorvida e emitida em pacotes, chamados <b>fótons</b>. Um fóton não tem massa nem carga, e carrega uma energia determinada por sua frequência:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> é a constante de Planck, ${sci(M.H)} J·s ou ${sci(M.H_EV)} eV·s. Em eV e nm, <i>hc</i> = ${M.HC} eV·nm, o que torna rápido calcular energias de fótons.</p>
      <p><b>Exemplo.</b> Luz verde de comprimento de onda ${M.PH.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>O mesmo resultado vem de <i>hc</i>/λ = ${M.HC}/${M.PH.lam}. No vidro (<i>n</i> = ${M.PH.n.toFixed(2)}) o fóton desacelera para <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s e seu comprimento de onda diminui para ${f(M.PH_LAMG, 0)} nm, mas sua frequência, e portanto sua energia, continua a mesma.</p>
      <p>Um fóton também tem momento linear, <i>p</i> = <i>h</i>/λ. De Broglie inverteu essa ideia: toda partícula com momento <i>p</i> tem um comprimento de onda</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Um elétron a ${sci(M.EL.v)} m/s tem <i>p</i> = ${sci(M.EL_P)} kg·m/s e λ = ${sci(M.EL_LAM)} m, cerca do espaçamento entre os átomos de um cristal, por isso um cristal difrata elétrons. Uma bola de beisebol (${M.BALL.m} kg a ${f(M.BALL.v, 0)} m/s) tem λ = ${sci(M.BALL_LAM)} m, pequeno demais para ser visto.</p>
      <p>Dispare elétrons um de cada vez contra duas fendas. Cada um chega a um único ponto, como uma partícula. Mas os pontos vão formando franjas claras e escuras, exatamente onde uma onda passando pelas duas fendas interferiria. Nenhuma das duas imagens sozinha é a verdade completa: isso é a <b>dualidade onda–partícula</b>. A teoria quântica também diz que a energia de um sistema ligado, como um elétron preso em um átomo, só pode assumir certos valores.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "Elétrons formam franjas de interferência, um por um",
  },
  {
    kicker: '19.2', title: "O modelo atômico de Bohr", sub: "órbitas que comportam comprimentos de onda inteiros",
    body: `
      <p class="lede">Um átomo é um núcleo minúsculo e denso de prótons e nêutrons com elétrons ao redor. Um núcleo se escreve <sup><i>A</i></sup><sub><i>Z</i></sub>X: <i>Z</i> é o número de prótons (qual elemento), <i>A</i> o número de prótons mais nêutrons. Isótopos de um elemento têm o mesmo <i>Z</i> e <i>A</i> diferente. Um átomo com mais ou menos elétrons do que prótons é um íon.</p>
      <p>No modelo de Bohr para o hidrogênio, o elétron se move em um círculo ao redor do próton, e a força de Coulomb é o que o mantém girando:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>Só algumas circunferências são permitidas: aquelas cujo comprimento é um número inteiro de comprimentos de onda de de Broglie do elétron, de modo que sua onda se fecha sobre si mesma como uma onda estacionária:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>Exemplo.</b> A menor órbita tem <i>r</i> = ${sci(M.R1)} m. Resolva a equação da força para a velocidade e depois ache o comprimento de onda:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>A circunferência é um comprimento de onda: esta é a órbita <i>n</i> = 1. As órbitas seguintes têm raios 4 e 9 vezes maiores e comportam 2 e 3 comprimentos de onda.</p>
      <p>Cada órbita permitida tem sua própria energia. Para o hidrogênio:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>As energias são negativas porque o elétron está ligado: zero é um elétron recém-liberado do átomo. O modelo é usado aqui apenas pelos seus níveis; ele não diz nada sobre a forma dos orbitais.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "Órbitas que comportam 1, 2 e 3 comprimentos de onda",
  },
  {
    kicker: '19.3', title: "Espectros de emissão e absorção", sub: "um fóton para cada salto entre níveis",
    body: `
      <p class="lede">Um elétron em um átomo só pode mudar de nível ganhando ou perdendo exatamente a energia entre eles. Quando faz isso com luz, um fóton carrega essa energia:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p>Um <b>diagrama de níveis de energia</b> desenha cada nível como um degrau na sua energia. Descer um degrau <b>emite</b> um fóton; subir um <b>absorve</b> um fóton, e só é absorvido um fóton cuja energia coincide com a diferença. Os outros passam direto.</p>
      <p><b>Exemplo.</b> Na figura, um átomo de hidrogênio começa com o elétron no nível 2:</p>
      <table class="data">
        <tr><th>salto</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "absorvido, azul-esverdeado" : M.lamOf(M.dE(a, b)) > 700 ? "emitido, infravermelho" : "emitido, vermelho"}</td></tr>`).join('')}
      </table>
      <p>A energia absorvida, ${f(M.dE(2, 4), 2)} eV, é igual à energia emitida nas duas descidas, ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}.</p>
      <p>Um gás quente de um só elemento emite luz apenas nos comprimentos de onda de seus próprios saltos: um <b>espectro de emissão</b> de linhas brilhantes. A luz branca enviada através de um gás frio do mesmo elemento perde exatamente esses comprimentos de onda: um <b>espectro de absorção</b>, linhas escuras sobre uma faixa contínua. Cada elemento tem seu próprio conjunto de níveis, então suas linhas o identificam.</p>
      <p>A energia para remover o elétron por completo é a <b>energia de ionização</b>. Ela é maior a partir do estado fundamental: ${f(M.IONIZE, 1)} eV para o hidrogênio a partir de <i>n</i> = 1, apenas ${f(-L[1], 2)} eV a partir de <i>n</i> = 2.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "Absorver um fóton, emitir dois",
  },
  {
    kicker: '19.4', title: "Radiação de corpo negro", sub: "o brilho de um objeto quente depende só da sua temperatura",
    body: `
      <p class="lede">Um <b>corpo negro</b> absorve toda a radiação que incide sobre ele. Aquecido, brilha com um espectro contínuo cuja forma depende apenas da sua temperatura, não do material de que é feito. As estrelas, o filamento de uma lâmpada e a sua pele são todos próximos de corpos negros.</p>
      <p>À medida que a temperatura sobe, o corpo negro emite mais em todos os comprimentos de onda, e seu pico se desloca para comprimentos de onda menores: um atiçador brilha em vermelho fosco, depois laranja, depois branco. A <b>lei de Wien</b> situa o pico:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>a superfície do Sol</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, visível</td></tr>
        <tr><td>o filamento de uma lâmpada</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, infravermelho</td></tr>
        <tr><td>uma pessoa</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, infravermelho</td></tr>
      </table>
      <p>A potência total irradiada, a área sob a curva vezes a área da superfície, cresce com a quarta potência da temperatura (<b>Stefan–Boltzmann</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>Exemplo.</b> O Sol, uma esfera de raio ${sci(M.SUN.R)} m a ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>Dobrar a temperatura multiplica a potência por 2<sup>4</sup> = 16. A teoria das ondas previa que um corpo negro deveria irradiar sem limite em comprimentos de onda curtos. Planck corrigiu a curva supondo que a energia é emitida em pacotes de <i>hf</i>: o primeiro passo da teoria quântica.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "Mais quente: mais brilhante e mais azul",
  },
  {
    kicker: '19.5', title: "O efeito fotoelétrico", sub: "um fóton libera um elétron",
    body: `
      <p class="lede">A luz incidindo sobre um metal limpo pode arrancar elétrons dele. O modo como isso acontece não pode ser explicado pela luz como onda:</p>
      <p>Abaixo de uma <b>frequência limiar</b> nenhum elétron sai, por mais intensa que seja a luz. Acima dela, eles saem de imediato, mesmo com luz fraca. Sua energia cinética máxima depende da frequência, não da intensidade; uma luz mais intensa libera mais elétrons, não elétrons mais rápidos.</p>
      <p>A explicação de Einstein: cada fóton entrega toda a sua energia <i>hf</i> a um elétron. Libertar o elétron exige pelo menos a <b>função trabalho</b> φ do metal, e o que sobra é energia cinética:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Exemplo.</b> Um metal tem φ = ${f(M.PE.phi, 2)} eV. Seu limiar, e o que fazem luzes de ${M.PE.lamA} nm e ${M.PE.lamB} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>Os fótons de ${M.PE.lamB} nm não libertam elétron algum, com qualquer intensidade; o maior comprimento de onda que funciona é ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm.</p>
      <p>Para medir <i>K</i><sub>max</sub>, aplica-se uma tensão através do intervalo de modo que ela empurre os elétrons de volta, e aumenta-se até a corrente cessar. Nesse <b>potencial de corte</b> até os elétrons mais rápidos são freados: <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub>, logo Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V a ${M.PE.lamA} nm.</p>
      <p>Um gráfico de <i>K</i><sub>max</sub> contra <i>f</i> é uma reta de inclinação <i>h</i>, a mesma para todo metal. Ela cruza o eixo <i>f</i> no limiar <i>f</i><sub>0</sub> e, prolongada para trás, encontra o eixo <i>K</i> em −φ.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Nenhum elétron abaixo do limiar",
  },
  {
    kicker: '19.6', title: "Espalhamento Compton", sub: "um fóton ricocheteia em um elétron",
    body: `
      <p class="lede">Raios X espalhados pelos elétrons de um sólido saem com comprimento de onda maior do que entraram, e quanto mais fortemente são desviados, maior ele fica. Uma onda se espalharia com o seu próprio comprimento de onda. Uma partícula que colide e cede energia não.</p>
      <p>Compton tratou o fenômeno como uma colisão entre um fóton e um elétron livre em repouso, com energia e momento linear conservados, usando <i>E</i> = <i>hf</i> e <i>p</i> = <i>h</i>/λ para o fóton. O fóton espalhado tem menos energia e, portanto, comprimento de onda maior, por</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>onde θ é o ângulo de desvio do fóton. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m, então a variação só importa para raios X e raios gama de comprimento de onda curto.</p>
      <p><b>Exemplo.</b> Um fóton de raio X de ${f(M.CO.lam, 4)} nm é espalhado por um ângulo θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>O elétron recua com os ${f(M.CO_KE, 1)} keV que o fóton perdeu. O momento linear é um vetor e se conserva nos dois eixos. O fóton chegou ao longo de <i>x</i> com <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s e sai ao longo de <i>y</i> com <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s, de modo que o elétron deve levar (em kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>O elétron sai ${f(M.CO_PHI, 1)}° abaixo do eixo <i>x</i>. No diagrama de momentos, o momento do fóton antes é igual ao do fóton depois mais o do elétron, ponta com cauda.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "Momento linear conservado em duas dimensões",
  },
  {
    kicker: '19.7', title: "Fissão e fusão", sub: "a massa que falta vira energia",
    body: `
      <p class="lede">Os prótons de um núcleo se repelem, e mesmo assim o núcleo se mantém unido. É a <b>força forte</b>, que atrai cada núcleon aos seus vizinhos mais próximos, que o mantém. Uma reação nuclear reorganiza os núcleons; ela conserva o número de núcleons, a carga, o momento linear e a energia, contando a massa como energia:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>Se os produtos têm menos massa que os reagentes, a massa que falta virou energia, levada como energia cinética dos produtos ou como fótons.</p>
      <p>A <b>fusão</b> une núcleos leves. O deutério e o trítio se fundem em hélio e um nêutron:</p>
      <table class="data">
        <tr><th>antes (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>depois (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Os dois produtos se afastam com momentos iguais e opostos, então o nêutron leve fica com a maior parte da energia: ${M.FU_KN.toFixed(1)} MeV, e o hélio com ${M.FU_KHE.toFixed(1)} MeV.</p>
      <p>A <b>fissão</b> divide um núcleo pesado. Um nêutron lento absorvido pelo urânio-235 pode dividi-lo:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>Os núcleons (236) e a carga (92) se equilibram. As massas (${M.MU.U235}, ${M.MU.Ba141} e ${M.MU.Kr92} u) deixam Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u, ou ${f(M.FI_E, 0)} MeV (${sci(M.FI_J)} J) a partir de um núcleo. A fissão é <b>induzida</b> quando uma partícula atinge o núcleo, como aqui, e <b>espontânea</b> quando um núcleo instável se divide sozinho. Os 3 nêutrons podem ir dividir mais núcleos.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "Um núcleo se divide; dois núcleos se fundem",
  },
  {
    kicker: '19.8', title: "Decaimento nuclear e meia-vida", sub: "aleatório para um núcleo, previsível para muitos",
    body: `
      <p class="lede">Um núcleo instável pode se transformar por conta própria, sem nenhum empurrão de fora, em um ou mais núcleos diferentes, ou em um nível de energia mais baixo do mesmo núcleo. Isso é o <b>decaimento radioativo</b>.</p>
      <p>Não se pode prever quando um núcleo específico vai decair: todo núcleo de um isótopo tem a mesma chance de decair a cada segundo, qualquer que seja a sua idade. Com muitos núcleos, essa chance faz o número restante cair de maneira previsível. A <b>meia-vida</b> <i>t</i><sub>½</sub> é o tempo para que metade deles decaia:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ é a <b>constante de decaimento</b>. A cada meia-vida o número restante cai pela metade, então a mesma lei pode ser escrita <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>.</p>
      <p><b>Exemplo.</b> Um isótopo hipotético tem <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h, e uma amostra começa com ${sci(M.EX.N0, 1)} núcleos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h são três meias-vidas, sobra um oitavo. ${f(M.EX.t2)} h não é um número inteiro de meias-vidas, então é preciso usar a exponencial.</p>
      <p>A figura acompanha ${M.DEC.N0} núcleos. Depois de uma meia-vida, restam ${M.decCount(M.DEC.half)}, não exatamente ${M.DEC.N0 / 2}: com poucos núcleos, o acaso aparece. Com os bilhões de qualquer amostra real, a curva é seguida quase exatamente. As meias-vidas vão de frações de segundo a bilhões de anos.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "Metade resta após cada meia-vida",
  },
  {
    kicker: '19.9', title: "Tipos de decaimento radioativo", sub: "alfa, beta e gama",
    body: `
      <p class="lede">O modo como um núcleo decai depende do isótopo. Em todo decaimento, o número de núcleons e a carga são os mesmos antes e depois.</p>
      <p><b>Decaimento alfa.</b> O núcleo emite uma partícula alfa, um núcleo de hélio-4: 2 prótons e 2 nêutrons. <i>A</i> diminui em 4 e <i>Z</i> em 2.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>Decaimento beta menos.</b> Um nêutron do núcleo se torna um próton, emitindo um elétron e um antineutrino. <i>A</i> fica igual e <i>Z</i> aumenta em 1.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>Decaimento beta mais.</b> Um próton se torna um nêutron, emitindo um <b>pósitron</b> (a antipartícula do elétron: mesma massa, carga +<i>e</i>) e um neutrino. <i>Z</i> diminui em 1.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>Decaimento gama.</b> Um núcleo deixado em estado excitado, muitas vezes após um decaimento alfa ou beta, desce a um nível mais baixo e emite um fóton de alta energia. <i>A</i> e <i>Z</i> não mudam.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>Os neutrinos não têm carga, têm massa quase nula e quase não interagem com a matéria. No decaimento beta eles levam parte da energia e mantêm equilibrado o <b>número leptônico</b>: o elétron ou pósitron e seu neutrino contam +1 e −1.</p>
      <table class="data">
        <tr><th>decaimento</th><th>emitido</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> e um antineutrino</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> e um neutrino</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>um fóton</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "Alfa, beta menos, beta mais, gama",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `Um fóton de luz verde, ${M.PH.lam} nm. Por mais que a luz seja espalhada ou atenuada, ela é absorvida um fóton de cada vez, cada um com a mesma energia.`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "Duas fendas estreitas. Cada elétron passa como uma onda que se espalha a partir das duas fendas e é encontrado em um ponto da tela.", facts: () => [["λ do elétron", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "A tela, vista de frente. Cada ponto é um elétron que chega. Um de cada vez parecem aleatórios; juntos formam as franjas que uma onda formaria.", facts: s => [["elétrons até agora", `${M.dualN(s.c)}`]] },
  nucleus: { text: "O núcleo do hidrogênio: um próton. Ele prende o elétron pela força de Coulomb.", facts: () => [['charge', '+e'], ["força em n = 1", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "Uma órbita permitida: sua circunferência contém um número inteiro de comprimentos de onda do elétron, então a onda se fecha sobre si mesma.", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["comprimentos de onda ao redor", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "O elétron. A atração de Coulomb em direção ao próton (cinza) é a força centrípeta que faz girar sua velocidade (azul).", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "Os níveis de energia do hidrogênio, desenhados em escala. Zero é o elétron recém-liberado; as diferenças diminuem em direção a ele.", facts: s => [["nível atual", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["para ionizar a partir de n = 1", eV(M.IONIZE, 1)]] },
  atomE: { text: "O elétron, em um nível ou saltando entre dois.", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "Fótons emitidos conforme o elétron desce. Cada um leva exatamente a energia entre os dois níveis.", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "Um fóton cuja energia coincide com a diferença do nível 2 ao nível 4, absorvido. Um fóton que não coincidisse com nenhuma diferença passaria direto.", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "A parte visível do espectro do hidrogênio: linhas brilhantes na emissão, os mesmos comprimentos de onda ausentes na absorção. Todas terminam ou começam no nível 2.", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "O espectro de corpo negro: potência irradiada em cada comprimento de onda. Sua forma é determinada só pela temperatura.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "O pico da curva, em λmax = b/T. Ele se desloca para comprimentos de onda menores conforme a temperatura sobe.", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "A área sob a curva: a potência total irradiada por metro quadrado, σT⁴. Ela cresce com a quarta potência de T.", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "A faixa visível, de 400 a 700 nm. Abaixo de cerca de 4000 K, a maior parte da luz é infravermelha.", facts: () => [] },
  metal: { text: `Uma superfície metálica limpa com função trabalho φ = ${M.PE.phi.toFixed(2)} eV: a menor energia que liberta um de seus elétrons.`, facts: () => [['φ', eV(M.PE.phi)], ["limiar f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "Luz chegando em fótons, cada um com energia hf. Frequência maior: mais energia por fóton, comprimento de onda menor.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Elétrons arrancados, um por fóton, com até hf − φ de energia cinética. Abaixo do limiar, nenhum.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "nenhum liberado"]]; } },
  kgraph: { text: "K_max contra a frequência: uma reta de inclinação h. Ela cruza o eixo f no limiar e, prolongada, encontra o eixo K em −φ.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `O fóton de raio X incidente, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `O fóton espalhado, desviado de ${M.CO.th}°: menos energia, portanto comprimento de onda maior.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "O elétron, antes em repouso, arremessado com a energia e o momento linear que o fóton perdeu.", facts: () => [["energia cinética", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `${f(M.CO_PHI, 1)}° abaixo de x`]] },
  pdiag: { text: "Momento antes = momento depois. O momento do fóton incidente (vermelho) é a soma, ponta com cauda, dos momentos do fóton espalhado e do elétron (azul).", facts: () => [["p antes", `${sci(M.CO_P0)}`], ["p′ do fóton", `${sci(M.CO_P2)}`], ["p do elétron", `${sci(M.CO_PE)}`]] },
  fission: { text: "O urânio-235 absorve um nêutron e se divide em bário-141, criptônio-92 e três nêutrons.", facts: () => [["massa perdida", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "O deutério (1 próton, 1 nêutron) e o trítio (1 próton, 2 nêutrons) se fundem em hélio-4 e um nêutron.", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["o nêutron fica com", `${M.FU_KN.toFixed(1)} MeV`], ["o hélio fica com", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "A massa da fusão antes e depois, a partir de 5.000 u. A fatia vermelha é a massa que virou energia.", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `${M.DEC.N0} núcleos de um isótopo hipotético. Vermelho: ainda não decaiu. Qual é o próximo é puro acaso.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt): o número restante, caindo pela metade a cada meia-vida. O ponto azul é a contagem na amostra.", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "O urânio-238 emite uma partícula alfa, um núcleo de hélio-4, e se torna tório-234.", facts: () => ab('alpha') },
  betam: { text: "No carbono-14, um nêutron se torna um próton, emitindo um elétron e um antineutrino. O núcleo se torna nitrogênio-14.", facts: () => ab('betam') },
  betap: { text: "No sódio-22, um próton se torna um nêutron, emitindo um pósitron e um neutrino. O núcleo se torna neônio-22.", facts: () => ab('betap') },
  gamma: { text: "Um núcleo excitado de níquel-60, deixado por um decaimento beta, desce ao estado fundamental e emite um fóton de raio gama.", facts: () => ab('gamma') },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Espalhamento e tunelamento", sub: "pacotes livres, degraus e barreiras",
    body: `
      <p class="lede">Role uma bola em direção a uma colina alta demais para ela e ela volta rolando, todas as vezes. Envie um elétron contra uma barreira de energia alta demais para ele e, às vezes, ele é encontrado do outro lado. Nada o empurrou por cima; a onda dele nunca parou na parede.</p>
      <p>A figura mostra essa onda: chega pela esquerda, é em grande parte refletida, se extingue exponencialmente dentro da barreira e sai pela direita menor, mas inteira. A chance de passar é a razão entre os quadrados das amplitudes, o <b>coeficiente de transmissão</b> <i>T</i>.</p>
      <p>Este capítulo trata de partículas não ligadas: como um pacote de ondas se move e se espalha, o que um degrau no potencial faz, como uma barreira é atravessada por tunelamento e duas coisas que o tunelamento explica: o microscópio que vê átomos individuais e o decaimento de núcleos pesados.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "Uma onda através de uma parede",
  },
  {
    kicker: '4.1', title: "A partícula livre", sub: "pacotes, velocidade de grupo e espalhamento",
    body: `
      <p class="lede">Com <i>V</i> = 0, os estados estacionários são ondas planas <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. Nenhuma é normalizável, então nenhuma é uma partícula real. Uma partícula é um <b>pacote de ondas</b>, uma superposição sobre um intervalo de <i>k</i>:</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>O pacote como um todo se move com a <b>velocidade de grupo</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, a velocidade clássica. Suas cristas viajam com a velocidade de fase ω/<i>k</i>, metade dela, e por isso recuam através do pacote (o ponto azul em relação ao vermelho).</p>
      <p>Como cada <i>k</i> se move com a própria velocidade, o pacote se espalha. Uma gaussiana de largura inicial σ se alarga como</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>dobrando de largura no tempo 2<i>m</i>σ<sup>2</sup>√3/ħ. Quanto mais estreito ele começa, maior a dispersão de momentos e mais rápido ele se espalha: o princípio da incerteza em movimento.</p>
      <p><b>Exemplo.</b> Um elétron localizado com σ = ${M.EL.s} nm: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, uma fração de femtossegundo. Uma conta de ${M.BALL.m * 1000} g localizada com 1 μm: ${sci(M.BALL_TSTAR)} s, cerca de ${sci(M.BALL_TSTAR / M.YEAR, 0)} anos, de modo que os objetos do dia a dia ficam parados.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "Um pacote se move e se espalha",
  },
  {
    kicker: '4.2', title: "Um degrau de potencial", sub: "reflexão onde uma bola passaria",
    body: `
      <p class="lede">Uma partícula encontra um degrau: <i>V</i> = 0 para <i>x</i> &lt; 0, <i>V</i> = <i>V</i><sub>0</sub> para <i>x</i> &gt; 0. Escreva o estado estacionário como uma onda incidente, uma onda refletida e uma transmitida, e case ψ e ψ′ no degrau.</p>
      <p><b>Acima do degrau</b> (<i>E</i> &gt; <i>V</i><sub>0</sub>), o número de onda cai de <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ para <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ, e parte da onda é refletida:</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>Uma partícula clássica com energia de sobra sempre passaria. Com <i>E</i> = 2<i>V</i><sub>0</sub>, <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 e <i>R</i> = ${M.STEP_R.toFixed(4)}: cerca de 3% voltam. Onde a onda refletida se sobrepõe à incidente, |ψ|<sup>2</sup> ondula.</p>
      <p><b>Abaixo do degrau</b> (<i>E</i> &lt; <i>V</i><sub>0</sub>), tudo é refletido, <i>R</i> = 1, mas a onda ainda penetra no degrau como <i>e</i><sup>−κ<i>x</i></sup>, com κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ. Para um elétron 1 eV abaixo do topo, a profundidade de penetração é 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm. Na frente do degrau, as ondas incidente e refletida formam uma onda estacionária.</p>
      <p>Aqui <i>T</i> não é |<i>t</i>|<sup>2</sup>: é a razão entre as correntes de probabilidade, que inclui as velocidades, de modo que <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>. Quando o outro lado está no mesmo potencial, como numa barreira, as velocidades coincidem e <i>T</i> = |<i>t</i>|<sup>2</sup>.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "Acima do degrau e abaixo dele",
  },
  {
    kicker: '4.3', title: "Tunelamento", sub: "através de uma barreira alta demais para subir",
    body: `
      <p class="lede">Agora uma barreira de altura <i>V</i><sub>0</sub> e largura <i>a</i>, com <i>E</i> &lt; <i>V</i><sub>0</sub>. Dentro dela, ψ é uma mistura de <i>e</i><sup>κ<i>x</i></sup> e <i>e</i><sup>−κ<i>x</i></sup>, e o que chega à parede do outro lado dá origem a uma onda transmitida. Casando as soluções nas duas paredes, obtém-se exatamente</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>sendo a aproximação válida quando κ<i>a</i> ≫ 1. A exponencial é tudo: <i>T</i> cai por um fator <i>e</i><sup>−2</sup> cada vez que a barreira engrossa por uma profundidade de penetração (a curva abaixo da figura).</p>
      <p><b>Exemplo.</b> Um elétron com ${M.EB.E} eV encontra uma barreira de ${M.EB.V0} eV: κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>.</p>
      <table class="data">
        <tr><th>largura</th><th><i>T</i> exato</th><th>aproximação</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>Dobrar a largura reduz <i>T</i> por um fator de cerca de ${f(M.EB_T05 / M.EB_T10, 0)}. Um próton no mesmo lugar tem κ maior por √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43, e <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> para 0.5 nm: o tunelamento é coisa de partículas leves e barreiras finas.</p>
      <p>A energia se conserva o tempo todo: a onda transmitida tem a mesma energia da incidente, apenas chega menos dela. O tunelamento é simplesmente o que as ondas fazem diante de uma barreira.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "Barreira mais espessa, exponencialmente menos passa",
  },
  {
    kicker: '4.4', title: "O microscópio de tunelamento", sub: "vendo átomos com uma corrente de tunelamento",
    body: `
      <p class="lede">Em 1981, Gerd Binnig e Heinrich Rohrer, na IBM em Zurique, mantiveram uma ponta metálica afiada a poucos décimos de nanômetro acima de uma superfície condutora e aplicaram uma pequena tensão. Os elétrons tunelam através do vão de vácuo, uma barreira com cerca de uma função trabalho de altura, e a corrente varia como <i>e</i><sup>−2κ<i>d</i></sup> com o vão <i>d</i>.</p>
      <p>Com uma função trabalho de φ ≈ ${M.STM.phi} eV, κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>, e então</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>Aproxime a ponta 0.1 nm, cerca de um terço da largura de um átomo, e a corrente aumenta quase nove vezes. Essa sensibilidade é todo o segredo. Um circuito de realimentação sobe e desce a ponta para manter a corrente constante enquanto ela varre, e a altura da ponta, registrada linha por linha, é um mapa da superfície átomo por átomo (o traço vermelho).</p>
      <p>Como quase toda a corrente passa pelo único átomo na extremidade da ponta, a resolução é muito mais fina que a própria ponta. Binnig e Rohrer dividiram o Prêmio Nobel de Física de 1986 por isso. A ponta também pode empurrar átomos individuais: em 1989, uma equipe da IBM escreveu “IBM” com 35 átomos de xenônio.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "Uma ponta que sente átomos",
  },
  {
    kicker: '4.5', title: "Decaimento alfa", sub: "A explicação de Gamow",
    body: `
      <p class="lede">Uma partícula alfa (dois prótons e dois nêutrons) dentro de um núcleo pesado é mantida pela força forte, um poço com poucos femtômetros de largura. Fora dele, o restante do núcleo a repele com a força de Coulomb, o que cria uma barreira muitos MeV mais alta que a energia da alfa.</p>
      <p>Classicamente, a alfa jamais poderia sair. Em 1928, George Gamow, e de forma independente Ronald Gurney e Edward Condon, trataram-na como uma onda que oscila dentro do núcleo, com uma chance minúscula de tunelar para fora a cada ida e volta. A chance é <i>e</i><sup>−2γ</sup> com γ = ∫κ <i>dr</i> através da barreira, e κ depende de quanto a energia está abaixo do topo da barreira.</p>
      <p>Uma pequena mudança na energia altera a espessura da barreira, e a exponencial transforma isso em uma enorme mudança no tempo de vida:</p>
      <table class="data">
        <tr><th>núcleo</th><th>energia da alfa</th><th>meia-vida</th></tr>
        <tr><td>polônio-212</td><td>${M.PO.E} MeV</td><td>cerca de ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>urânio-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} anos</td></tr>
      </table>
      <p>O dobro da energia, e uma meia-vida cerca de ${sci(M.ALPHA_RATIO, 0)} vezes menor. A regra de Geiger–Nuttall, encontrada a partir de dados em 1911 (o logaritmo da meia-vida cai abruptamente quando a energia da alfa aumenta), esperou 17 anos por essa explicação.</p>
      <p>O mesmo tunelamento, no sentido inverso, é como o Sol brilha: os prótons em seu núcleo não têm energia para vencer a barreira de Coulomb uns dos outros e só se fundem tunelando através dela.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "Uma alfa vaza através da barreira de Coulomb",
  },
];

export const PLATES = {
  dens: { text: "A densidade de probabilidade de um pacote livre: ele viaja com a velocidade clássica e se espalha ao longo do caminho.", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "A parte real de ψ: as cristas dentro do pacote. Elas são mais curtas na frente, onde as componentes mais rápidas se reuniram.", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "Vermelho: o centro do pacote, que se move com a velocidade de grupo ħk/m. Azul: uma crista, que se move com a velocidade de fase ħk/2m e por isso desliza para trás através do pacote.", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "A largura do pacote, que cresce como σ√(1 + (ħt/2mσ²)²).", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["σ em t = 0", `${M.FREE.s}`]] },
  above: { text: "Uma onda com energia igual ao dobro da altura do degrau. A maior parte segue em frente, mais devagar (comprimento de onda maior); cerca de 3% é refletida, e a sobreposição faz |ψ|² ondular.", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "Uma onda com energia igual à metade da altura do degrau. Tudo é refletido, formando uma onda estacionária, mas ψ penetra no degrau como uma cauda que decai.", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "Uma barreira retangular com o dobro da altura da energia da partícula, com a largura variando.", facts: s => [["largura a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "O estado estacionário de espalhamento, com a parte real girando no tempo: incidente mais refletida à esquerda, uma mistura que decai dentro e uma onda transmitida menor à direita.", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²: ondulada à esquerda, onde as ondas incidente e refletida interferem, decaindo através da barreira, constante à direita, onde só uma onda viaja.", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "A transmissão exata em função da largura da barreira, para E = V₀/2. Cada unidade de largura acrescentada a reduz por cerca de e^(−2κ).", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "Uma superfície condutora: uma fileira de átomos, cada um uma elevação na densidade dos elétrons.", facts: () => [["função trabalho", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "Uma ponta metálica afiada, terminando em um único átomo, mantida a poucos décimos de nanômetro acima da superfície.", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "Elétrons tunelando através do vão de vácuo. A corrente cai por e^(−2κd): quase nove vezes a cada 0.1 nm.", facts: () => [["a cada 0.1 nm", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "A altura da ponta enquanto a realimentação mantém a corrente constante: um perfil dos átomos.", facts: s => [["ponta em", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "A energia potencial da alfa: um poço profundo dentro do núcleo (a força forte) e, fora, uma barreira de Coulomb que cai como 1/r.", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "A energia da alfa: abaixo do topo da barreira, portanto classicamente presa.", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "A onda da alfa, desenhada de forma esquemática: oscila dentro, decai através da barreira e sai como uma pequena onda emergente.", facts: () => [["escape por oscilação", "e^(−2∫κ dr)"]] },
};

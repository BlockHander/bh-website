// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Interferência", sub: "duas ondas, franjas e filmes",
    body: `
      <p class="lede">Faça um laser atravessar duas fendas estreitas e a luz no anteparo adiante não serão duas linhas brilhantes, mas uma fileira de listras claras e escuras. Onde as ondas das duas fendas chegam em fase, elas se reforçam; onde chegam defasadas de meio comprimento de onda, se cancelam.</p>
      <p>Na figura, as cristas se espalham de cada fenda como semicírculos, vermelhas de uma e azuis da outra. Um ponto desliza ao longo do anteparo enquanto se comparam seus dois caminhos: claro onde diferem por um número inteiro de comprimentos de onda, escuro no meio.</p>
      <p>Raios não explicam isso; é preciso tratar a luz como onda. Este capítulo mostra quando as ondas se somam e se cancelam e depois segue essa única regra pelas fendas de Young, pelos filmes finos e revestimentos, pelo interferômetro de Michelson e pelos anéis de Newton.</p>
`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "Duas fendas",
  },
  {
    kicker: '5.1', title: "Superposição e coerência", sub: "as ondas se somam; as intensidades nem sempre",
    body: `
      <p class="lede">Onde duas ondas de luz se sobrepõem, seus campos elétricos se somam. É o <b>princípio da superposição</b>, e ele vale porque as equações de Maxwell são lineares.</p>
      <p>Duas ondas de mesma amplitude <i>A</i> e mesma frequência, defasadas de uma fase δ, somam-se numa onda de amplitude 2<i>A</i>|cos(δ/2)|. A intensidade é proporcional ao quadrado da amplitude, então</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>em que <i>I</i><sub>0</sub> é a intensidade de uma onda sozinha. Em fase (δ = 0, 2π, …) a intensidade é 4<i>I</i><sub>0</sub>, não 2<i>I</i><sub>0</sub>: interferência <b>construtiva</b>. Meio ciclo fora de fase (δ = π, 3π, …) ela é zero: <b>destrutiva</b>. A energia não se perde, apenas se desloca: na média sobre δ, a intensidade é 2<i>I</i><sub>0</sub>. Na figura, δ dá uma volta completa e a soma cresce e some.</p>
      <p>Uma diferença de caminho Δ entre as duas ondas dá uma diferença de fase</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>então claro exige Δ = <i>m</i>λ e escuro Δ = (<i>m</i> + ½)λ. Isso só aparece se a fase entre as ondas se mantiver estável: as ondas precisam ser <b>coerentes</b>. Duas lâmpadas separadas não são; suas fases variam muitas vezes por nanossegundo e as franjas se apagam. Os experimentos de interferência dividem um só feixe em dois. Mesmo assim, a diferença de caminho precisa ficar dentro do <b>comprimento de coerência</b> da luz: cerca de um micrômetro para a luz branca, e por isso as bolhas de sabão só mostram cor quando finas, e até centenas de metros para um laser estabilizado.</p>
`,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "Duas ondas e sua soma",
  },
  {
    kicker: '5.2', title: "A dupla fenda de Young", sub: "claro onde os caminhos diferem por comprimentos de onda inteiros",
    body: `
      <p class="lede">O experimento de Thomas Young, dos primeiros anos de 1800, foi a primeira evidência convincente de que a luz é uma onda. A luz de uma fonte passa por duas fendas separadas por uma distância <i>d</i>; as duas fendas agem como duas fontes coerentes.</p>
      <p>Para um ponto num anteparo distante, no ângulo θ, o caminho vindo de uma fenda é maior por <i>d</i> sen θ. As franjas claras e escuras ocorrem em</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>Num anteparo a uma distância <i>L</i>, para ângulos pequenos (sen θ ≈ tg θ = <i>y</i>/<i>L</i>), as franjas claras são igualmente espaçadas:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>Um laser de hélio-neônio (λ = ${Y.lam} nm) através de fendas separadas por ${Y.d} mm, num anteparo a ${Y.L.toFixed(2)} m, dá franjas separadas por ${M.Y_DY.toFixed(2)} mm; a primeira franja clara fica a apenas ${M.Y_TH1.toFixed(3)}° do centro. Medir Δ<i>y</i>, <i>L</i> e <i>d</i> permite medir λ, e foi assim que Young obteve pela primeira vez os comprimentos de onda da luz.</p>
      <p>Na figura, desenhada em comprimentos de onda, as fendas estão separadas por ${M.YF.d}λ e o anteparo está a ${M.YF.L}λ, então as franjas ficam separadas por cerca de ${M.YF_DY}λ. A curva ao lado do anteparo é a intensidade, cos²(πΔ/λ). (Fendas reais também têm largura; o Capítulo 6 mostra como isso enfraquece as franjas externas.)</p>
`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "A dupla fenda de Young",
  },
  {
    kicker: '5.3', title: "Filmes finos", sub: "bolhas de sabão e lentes com revestimento",
    body: `
      <p class="lede">Um filme fino reflete a luz das suas duas superfícies. As duas reflexões se sobrepõem, e a espessura do filme define o caminho entre elas.</p>
      <p>A segunda reflexão percorre 2<i>t</i> a mais, através de um filme de índice <i>n</i>, então o caminho óptico extra é 2<i>nt</i> (perto da incidência normal). Mais uma regra: a reflexão num meio de índice <b>maior</b> inverte a fase da onda em π (meio comprimento de onda); a reflexão num índice menor não inverte.</p>
      <p>Um <b>revestimento antirreflexo</b> de MgF<sub>2</sub> (<i>n</i> = ${M.N_MGF2}) sobre vidro (<i>n</i> = ${M.N_GLASS}): as duas reflexões são em índice maior, então as duas invertem, e só importa 2<i>nt</i>. Elas se cancelam quando 2<i>nt</i> = λ/2, uma camada de quarto de onda:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>O vidro sem revestimento reflete ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} da luz em cada superfície; este revestimento reduz isso a cerca de ${pct(M.R_COATED)} em ${M.AR.lam} nm. O cancelamento é incompleto porque as duas reflexões são desiguais, e enfraquece nas pontas do espectro, e por isso as lentes revestidas parecem levemente roxas. Na figura, o revestimento engrossa de ${M.FILM.lo} a ${M.FILM.hi} nm e o vale da refletância desliza pelo espectro, ficando em λ = 4<i>nt</i>.</p>
      <p>Um <b>filme de sabão</b> no ar tem apenas uma inversão (na face da frente), então reflete mais fortemente um comprimento de onda quando 2<i>nt</i> = (<i>m</i> + ½)λ. O filme mais fino que reflete ${M.AR.lam} nm com força tem ${M.SOAP_T.toFixed(0)} nm de espessura. Quando um filme escorre e fica mais fino que cerca de um quarto do menor comprimento de onda visível, todas as cores se cancelam e o filme fica preto logo antes de estourar.</p>
`,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "Um revestimento antirreflexo",
  },
  {
    kicker: '5.4', title: "O interferômetro de Michelson", sub: "medindo com comprimentos de onda",
    body: `
      <p class="lede">O interferômetro de Albert Michelson (1881) divide um feixe em dois com um espelho semiprateado, envia as metades por dois braços até espelhos e as reúne de novo num detector.</p>
      <p>Mover um espelho por uma distância <i>d</i> alonga a ida e volta desse feixe em 2<i>d</i>. Cada vez que 2<i>d</i> cresce de um comprimento de onda, o detector passa por um ciclo claro-escuro, uma franja:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>Contar ${M.MICH.N} franjas de luz de hélio-neônio (${M.MICH.lam} nm) significa que o espelho se moveu</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>Na figura, o espelho percorre ${M.MF.hi} comprimentos de onda (desenhados muito ampliados) e volta, e o brilho do detector sobe e desce ${2 * M.MF.hi} vezes em cada sentido.</p>
      <p>Michelson e Morley o usaram em 1887 para procurar o movimento da Terra através de um éter que carregaria a luz, e não encontraram nada. A mesma disposição, com braços de ${M.LIGO.arm} km, é o LIGO, que detectou ondas gravitacionais pela primeira vez em 2015: uma onda de deformação de cerca de 10<sup>−21</sup> ao passar muda o comprimento de um braço em cerca de ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m, cerca de 1/400 da largura de um próton.</p>
`,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "Um interferômetro de Michelson",
  },
  {
    kicker: '5.5', title: "Anéis de Newton", sub: "testando uma lente com suas próprias reflexões",
    body: `
      <p class="lede">Apoie uma lente suavemente curva sobre uma placa plana de vidro. Entre elas há uma cunha de ar, com espessura zero no centro e crescente para fora como <i>t</i> = <i>r</i>²/2<i>R</i>, para uma superfície de lente de raio <i>R</i>.</p>
      <p>A luz se reflete na parte de baixo da lente e na parte de cima da placa. A segunda reflexão (no vidro, vindo do ar) inverte a fase; a primeira não. Então as duas se cancelam onde o caminho extra 2<i>t</i> é um número inteiro de comprimentos de onda, inclusive no centro, que é escuro. Os anéis escuros ficam em</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>Para a luz do sódio (${M.NR.lam} nm) e <i>R</i> = ${M.NR.R.toFixed(2)} m, os três primeiros anéis escuros têm raios de ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm. Eles se aproximam uns dos outros para fora, pois <i>r</i> cresce apenas como √<i>m</i>, e crescem com √λ: na figura, o comprimento de onda varia de ${M.NR.lo} a ${M.NR.hi} nm e os anéis pulsam.</p>
      <p>Newton descreveu esses anéis na sua <i>Opticks</i> (1704) sem aceitar que a luz fosse uma onda. Os ópticos ainda usam o efeito: uma lente colocada sobre uma superfície-padrão de forma certa mostra poucos anéis regulares, ou nenhum, quando é boa, e anéis assimétricos onde não é.</p>
`,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "Anéis de Newton",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "Uma onda, amplitude 1.", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "Uma segunda onda de mesma frequência e amplitude, deslocada pela fase δ.", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "As duas somadas ponto a ponto. Sua amplitude é 2|cos(δ/2)|, sua intensidade 4 cos²(δ/2) vezes a de uma onda.", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "Um anteparo com duas fendas estreitas. A luz de uma fonte passa pelas duas, então elas agem como fontes coerentes.", facts: () => [["d (desenhado)", `${M.YF.d} λ`]] },
  screen: { text: "O anteparo, com a intensidade desenhada ao lado: claro onde os dois caminhos diferem por um número inteiro de comprimentos de onda.", facts: () => [["L (desenhado)", `${M.YF.L} λ`], ["espaçamento ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "Cristas, separadas por um comprimento de onda: ondas planas chegando da esquerda, semicírculos se espalhando de cada fenda. Onde crista encontra crista, a luz é clara.", facts: () => [] },
  paths: { text: "Os dois caminhos até um ponto do anteparo. A diferença Δ entre eles, em comprimentos de onda, decide o brilho do ponto.", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `Vidro, índice ${M.N_GLASS}. Sem revestimento, ele reflete ${pct(M.R_BARE)} da luz na incidência normal.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `Um revestimento de fluoreto de magnésio, índice ${M.N_MGF2}, entre o ar e o vidro.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["quarto de onda em 550 nm", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "Luz chegando quase na vertical (desenhada inclinada para distinguir os raios refletidos).", facts: () => [] },
  coatRefl: { text: "A reflexão no topo do revestimento (vermelha) e a no vidro embaixo dele (azul). Ambas invertem a fase; a azul percorre 2nt a mais.", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["cancela melhor em", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "A refletância da superfície revestida ao longo do espectro visível, comparada ao vidro sem revestimento (linha cinza).", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["mínimo em", `${lm.toFixed(0)} nm`], ["R em 550 nm", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "Um espelho semiprateado a 45°: deixa passar metade da luz e reflete metade.", facts: () => [] },
  mirror1: { text: "O espelho fixo, na ponta de um braço.", facts: () => [] },
  mirror2: { text: "O espelho móvel. Cada λ/2 que ele se move soma λ à ida e volta e faz passar uma franja pelo detector.", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["franjas passadas", (2 * d).toFixed(2)]]; }) },
  laser: { text: `Um laser de hélio-neônio, ${M.MICH.lam} nm: coerente por muito mais que a diferença entre os braços.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "O detector, onde os dois feixes se recombinam. Seu brilho é cos²(2πd/λ).", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "O feixe de laser, dividido em dois braços e recombinado.", facts: () => [] },
  ringsTop: { text: "Os anéis vistos de cima, em luz refletida. Escuro no centro, onde a lente toca a placa.", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "O brilho refletido ao longo de um diâmetro: sen²(2πt/λ), zero onde a folga é um múltiplo de λ/2.", facts: () => [] },
  gapPlot: { text: `A espessura da folga de ar sob uma superfície de lente de raio ${M.NR.R.toFixed(2)} m: t = r²/2R, algumas centenas de nanômetros nos anéis.`, facts: () => [["t em r = 1 mm", `${M.gap(1).toFixed(0)} nm`]] },
};

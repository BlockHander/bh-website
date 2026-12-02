// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Cinética", sub: "com que rapidez e por qual caminho",
    body: `
      <p class="lede">A termodinâmica diz se uma reação pode ocorrer. A cinética diz com que velocidade ela ocorre e por quais etapas.</p>
      <p>Na caixa, ${N2O5} moléculas (pretas) se decompõem: 2 ${N2O5} → 4 ${NO2} + ${O2}. Cada uma que reage deixa dois ${NO2} (azul) e meio ${O2} (cinza). O gráfico acompanha as concentrações enquanto isso acontece.</p>
      <p>A reação é mais rápida no início e fica mais lenta à medida que ${N2O5} se esgota. Metade dele desaparece após ${D.half} s, e metade do que restou após mais ${D.half} s.</p>
      <p>Este capítulo mede velocidades, encontra a <b>lei de velocidade</b> que relaciona a velocidade às concentrações, acompanha as concentrações ao longo do tempo e depois olha por dentro: moléculas colidindo, a barreira de energia que precisam superar, a sequência de etapas de uma reação e como um catalisador abre um caminho mais rápido.</p>
`,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "Decomposição do N₂O₅",
  },
  {
    kicker: '5.1', title: "Velocidades de reação", sub: "variação da concentração por unidade de tempo",
    body: `
      <p class="lede">A <b>velocidade</b> de uma reação é a rapidez com que a concentração de um reagente diminui, ou a de um produto aumenta, em M/s.</p>
      <p>Os coeficientes determinam como as velocidades se comparam. Para 2 ${N2O5} → 4 ${NO2} + ${O2}, ${NO2} se forma com o dobro da rapidez com que ${N2O5} é consumido, e ${O2} com metade. Divida cada uma pelo seu coeficiente e elas coincidem: essa é a <b>velocidade da reação</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>Velocidade média.</b> De 0 a ${tA} s, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s. Assim, ${N2O5} é consumido a ${sci(-M.AVG)} M/s, ${NO2} se forma a ${sci(-2 * M.AVG)} M/s e ${O2} a ${sci(-M.AVG / 2)} M/s.</p>
      <p><b>Velocidade instantânea.</b> A inclinação da tangente vermelha: em <i>t</i> = ${D.at} s, ${N2O5} está sendo consumido a ${sci(RAT)} M/s, menos que a média, porque a velocidade diminui à medida que ${N2O5} é consumido.</p>
      <p>As velocidades dependem das concentrações dos reagentes, da temperatura, da área superficial de um reagente sólido e dos catalisadores. Qualquer propriedade que acompanhe a concentração (cor por absorbância, pressão do gás, condutividade) pode ser usada para medi-las.</p>
`,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "A velocidade é uma inclinação",
  },
  {
    kicker: '5.2', title: "A lei de velocidade", sub: "obtida experimentalmente, pelas velocidades iniciais",
    body: `
      <p class="lede">Uma <b>lei de velocidade</b> dá a velocidade em função das concentrações dos reagentes: velocidade = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i> e <i>n</i> são as <b>ordens</b> em relação a cada reagente; a soma delas é a ordem global. <i>k</i> é a <b>constante de velocidade</b>: fixa a uma dada temperatura, maior em temperatura mais alta. As ordens precisam ser medidas: numa reação global, elas não precisam coincidir com os coeficientes.</p>
      <p><b>O método das velocidades iniciais.</b> Para 2 NO + ${O2} → 2 ${NO2}, velocidade = −Δ[${O2}]/Δ<i>t</i>, medida bem no início (as tangentes em <i>t</i> = 0):</p>
      <table class="data">
        <tr><th>ensaio</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>velocidade inicial (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>Ensaios 1 → 2: [NO] dobra, [${O2}] permanece, e a velocidade aumenta ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>. Logo, a reação é de segunda ordem em NO. Ensaios 1 → 3: [${O2}] dobra e a velocidade dobra: primeira ordem em ${O2}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p>As unidades de <i>k</i> fazem a velocidade sair em M/s. Elas indicam a ordem global: M/s para ordem zero, s<sup>−1</sup> para primeira, M<sup>−1</sup> s<sup>−1</sup> para segunda, M<sup>−2</sup> s<sup>−1</sup> para terceira. Na figura, as barras mostram a velocidade de cada ensaio agora: todas diminuem à medida que os reagentes são consumidos.</p>
`,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "Três ensaios, três velocidades iniciais",
  },
  {
    kicker: '5.3', title: "Concentração ao longo do tempo", sub: "leis de velocidade integradas, meia-vida e o teste da linha reta",
    body: `
      <p class="lede">Cada ordem simples dá [A] em função do tempo. Uma das formas de representar os dados é uma reta, e isso revela a ordem.</p>
      <table class="data">
        <tr><th></th><th>zero</th><th>primeira</th><th>segunda</th></tr>
        <tr><td>velocidade</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>[A] em <i>t</i></td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>gráfico retilíneo</td><td>[A] vs <i>t</i></td><td>ln[A] vs <i>t</i></td><td>1/[A] vs <i>t</i></td></tr>
        <tr><td>inclinação</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>Os dados de ${N2O5} de 5.1, representados de três formas: só ln[A] contra <i>t</i> é uma reta, então o decaimento é de primeira ordem, e a inclinação é −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>.</p>
      <p><b>Meia-vida.</b> Numa reação de primeira ordem, o tempo para cair à metade é o mesmo em qualquer concentração:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s são ${D.tmax / D.half} meias-vidas, então ${D.A0.toFixed(3)} M cai para ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M. O decaimento radioativo também é de primeira ordem. Para ordem zero e segunda ordem, a meia-vida muda à medida que [A] diminui.</p>
      <p><b>Exemplo.</b> [${N2O5}] após ${D.later} s: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}, então [A] = ${LATER.toFixed(4)} M.</p>
`,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "Qual gráfico é uma reta?",
  },
  {
    kicker: '5.4', title: "Reações elementares", sub: "uma colisão, uma lei de velocidade que você pode escrever",
    body: `
      <p class="lede">Uma <b>reação elementar</b> é um único evento molecular: uma molécula que se desfaz ou duas que colidem. Sua lei de velocidade decorre da própria equação.</p>
      <p>Duas moléculas só podem reagir quando se encontram, e o número de encontros A–B por segundo é proporcional a [A] × [B]. Na figura, cada par A–B é uma linha, vermelha quando as duas estão próximas: dobre o A e os pares dobram de ${M.PAIRS.left[0] * M.PAIRS.left[1]} para ${M.PAIRS.right[0] * M.PAIRS.right[1]}, e os encontros também, em média.</p>
      <table class="data">
        <tr><th>etapa elementar</th><th>molecularidade</th><th>lei de velocidade</th></tr>
        <tr><td>A → produtos</td><td>unimolecular</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → produtos</td><td>bimolecular</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → produtos</td><td>bimolecular</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → produtos</td><td>termolecular</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>Somente para uma etapa elementar, os expoentes são os coeficientes. Três partículas se encontrarem ao mesmo tempo é raro, por isso as etapas termoleculares são raras; com quatro, nunca se viu.</p>
      <p>Uma etapa unimolecular não precisa de parceiro: cada molécula tem a mesma chance de se transformar a cada segundo, então o número das que se transformam é proporcional a quantas existem. É por isso que o recipiente de ${N2O5} em 5.1 decai com ordem um.</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "Todo par A–B poderia colidir",
  },
  {
    kicker: '5.5', title: "O modelo de colisões", sub: "com força suficiente e na orientação certa",
    body: `
      <p class="lede">Uma colisão só forma produtos se as moléculas se encontram com a <b>orientação</b> certa e com pelo menos a <b>energia de ativação</b>, <i>E</i><sub>a</sub>, entre elas.</p>
      <p>Em NO + O<sub>3</sub> → ${NO2} + ${O2}, o N do NO deve atingir um O da extremidade do ozônio. A figura faz três tentativas: primeiro o lado do O, ela rebate; primeiro o lado do N, mas lenta, ela rebate; primeiro o lado do N e rápida, um O passa para o outro lado. A maioria das colisões em um gás falha.</p>
      <p><b>As energias se distribuem.</b> Em qualquer temperatura, as moléculas têm uma faixa de energias cinéticas, a <b>distribuição de Maxwell–Boltzmann</b> (abaixo). Só a cauda igual ou acima de <i>E</i><sub>a</sub> (em vermelho) pode reagir.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th>fração com <i>E</i> ≥ ${M.MB.Ea} kJ/mol</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>O aquecimento achata a curva e a desloca para a direita; a área sob ela continua 1. Um aumento de ${M.MB.T2 - M.MB.T1} K dá ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} vezes mais moléculas acima da barreira aqui: uma pequena mudança na temperatura pode causar uma grande mudança na velocidade. As colisões também ficam mais frequentes, mas esse efeito é bem menor.</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "Orientação e a cauda de energia",
  },
  {
    kicker: '5.6', title: "O perfil de energia da reação", sub: "sobe a barreira e desce até os produtos",
    body: `
      <p class="lede">Um <b>perfil de energia</b> mostra a energia das moléculas que reagem enquanto se transformam de reagentes em produtos.</p>
      <p>No topo está o <b>estado de transição</b> (ou complexo ativado, ‡): ligações pela metade rompidas, pela metade formadas. Ele dura no máximo uma vibração e não pode ser isolado.</p>
      <p>A subida dos reagentes até o topo é <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol. A descida dos reagentes aos produtos é Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol: a reação é exotérmica. A reação inversa precisa subir ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol.</p>
      <p>A maioria dos pares sobe um pouco e volta, como a bola faz três vezes antes de passar. O aquecimento dá a mais deles a energia para chegar ao topo, então <i>k</i> aumenta. A <b>equação de Arrhenius</b> diz como:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> conta as colisões com a orientação certa; a exponencial é a fração com energia suficiente. Quanto maior a <i>E</i><sub>a</sub>, menor o <i>k</i> e mais fortemente <i>k</i> depende da temperatura. Um gráfico de ln <i>k</i> contra 1/<i>T</i> é uma reta de inclinação −<i>E</i><sub>a</sub>/<i>R</i>.</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "Sobre a barreira",
  },
  {
    kicker: '5.7', title: "Mecanismos de reação", sub: "as etapas que uma reação realmente segue",
    body: `
      <p class="lede">A maioria das reações ocorre em várias etapas elementares. A sequência é o <b>mecanismo</b>; suas etapas devem somar a equação global.</p>
      <p>Abaixo de cerca de 500 K, NO<sub>2</sub> + CO → NO + ${CO2} ocorre em duas etapas, mostradas na figura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>Some as etapas e cancele o que aparece dos dois lados: ${NO3}, e um ${NO2}.</p>
      <p>${NO3} é um <b>intermediário</b>: formado em uma etapa e consumido em uma etapa posterior (em vermelho na figura). Ele nunca aparece na equação global.</p>
      <p>Um <b>catalisador</b> é o inverso: consumido em uma etapa inicial e formado de novo em uma etapa posterior. Também não aparece na equação global, mas está presente no início.</p>
      <p>Um mecanismo é uma hipótese. Ele deve somar a equação correta e concordar com a lei de velocidade medida (5.8); encontrar um intermediário o reforça. A concordância torna um mecanismo plausível, nunca comprovado.</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO, etapa por etapa",
  },
  {
    kicker: '5.8', title: "Mecanismo e lei de velocidade", sub: "a etapa lenta define o ritmo",
    body: `
      <p class="lede">Uma reação não pode ser mais rápida que a sua etapa mais lenta: a <b>etapa determinante da velocidade</b>. Quando é a primeira etapa, a lei de velocidade é a da própria etapa lenta.</p>
      <p>Para NO<sub>2</sub> + CO, a etapa 1 é lenta e elementar, então a lei de velocidade é lida dela:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>O CO não aparece: ele só participa da etapa rápida 2, que consome ${NO3} tão rápido quanto a etapa 1 consegue formar. A reação é de segunda ordem em ${NO2} e de ordem zero em CO, como os experimentos mostram. Pela equação global, você poderia ter imaginado <i>k</i>[${NO2}][CO], o que está errado.</p>
      <p><b>Exemplo.</b> Com <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup> e [${NO2}] = ${MR.no2.toFixed(2)} M, velocidade = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s, seja [CO] igual a ${MR.co.toFixed(2)} M ou o dobro. Dobrar [${NO2}] leva a ${(4 * MECH_RATE).toFixed(3)} M/s.</p>
      <p>Uma lei de velocidade em termos de um intermediário não está concluída: intermediários não podem ser ajustados no laboratório. Para quando a etapa lenta vem depois e usa um intermediário, veja 5.9.</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "A etapa 1 é o gargalo",
  },
  {
    kicker: '5.9', title: "A aproximação do pré-equilíbrio", sub: "um equilíbrio rápido antes da etapa lenta",
    body: `
      <p class="lede">Quando uma etapa rápida e reversível vem antes da lenta, a primeira etapa chega ao equilíbrio, e esse equilíbrio define a concentração do intermediário.</p>
      <p>Um mecanismo para 2 NO + ${O2} → 2 ${NO2}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>A etapa lenta dá velocidade = <i>k</i><sub>2</sub>[${N2O2}][${O2}], mas ${N2O2} é um intermediário. A etapa 1 vai e volta muitas vezes para cada passagem pela etapa 2 (a bola), então as velocidades direta e inversa são iguais:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>Essa é a lei de velocidade medida em 5.2, com <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>. Com <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup> e <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>, <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>.</p>
      <p>Uma única etapa termolecular, 2 NO + ${O2} → 2 ${NO2}, daria a mesma lei de velocidade. Só a lei de velocidade não permite decidir entre elas.</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "Vai e volta, depois passa",
  },
  {
    kicker: '5.10', title: "Perfis de energia de várias etapas", sub: "uma barreira por etapa, um vale por intermediário",
    body: `
      <p class="lede">O perfil de energia de um mecanismo tem uma barreira para cada etapa elementar e um vale para cada intermediário.</p>
      <p>Para NO<sub>2</sub> + CO: a primeira elevação é a etapa 1, e seu pico é o primeiro estado de transição. O vale é ${NO3} + NO + CO, o estágio intermediário. A segunda elevação é a etapa 2.</p>
      <p>A <i>E</i><sub>a</sub> de cada etapa é medida a partir do vale imediatamente anterior. A da etapa 1 é maior, então a etapa 1 é mais lenta: <b>a etapa determinante da velocidade tem a maior energia de ativação</b>.</p>
      <p>O Δ<i>H</i> global é produtos menos reagentes, qualquer que seja o caminho. A partir das entalpias de formação:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Para ler um perfil: conte as elevações para saber o número de etapas; os vales entre elas são intermediários; a maior barreira marca a etapa lenta; os níveis das pontas dão o sinal de Δ<i>H</i>.</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "Duas etapas, duas barreiras",
  },
  {
    kicker: '5.11', title: "Catálise", sub: "um novo caminho com barreira menor",
    body: `
      <p class="lede">Um <b>catalisador</b> acelera uma reação ao lhe dar um novo mecanismo com menor energia de ativação. Ele é consumido em uma etapa e formado de novo em uma etapa posterior, então não se esgota.</p>
      <p>O peróxido de hidrogênio se decompõe lentamente, 2 ${H2O2} → 2 ${H2O} + ${O2}. Os íons iodeto o aceleram:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>O I<sup>−</sup> entra e volta a sair; o IO<sup>−</sup> é um intermediário. A lei de velocidade, dada pela etapa lenta, é <i>k</i>[${H2O2}][I<sup>−</sup>]: um catalisador pode aparecer na lei de velocidade, mas não na equação global.</p>
      <p>A <i>E</i><sub>a</sub> cai de cerca de ${M.CAT.Ea} para cerca de ${M.CAT.EaCat} kJ/mol. A ${M.CAT.T} K, sem mudar mais nada, <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> torna <i>k</i> cerca de ${sci(M.SPEEDUP, 0)} vezes maior. Os níveis inicial e final não se movem, então Δ<i>H</i> (${M.CAT.dH} kJ) não muda, nem o equilíbrio que a reação atinge. As reações direta e inversa são aceleradas igualmente.</p>
      <p><b>Tipos de catálise.</b> Na catálise <b>ácido–base</b>, um reagente ganha ou perde um próton, o que o faz reagir mais rápido. Na catálise de <b>superfície</b> (um metal, por exemplo), os reagentes se ligam a uma superfície, o que forma um novo intermediário ou os aproxima na orientação certa. As <b>enzimas</b> ligam os reagentes em um sítio ativo e funcionam dessas mesmas maneiras.</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "Um caminho mais baixo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `Cada bola preta é uma molécula de ${N2O5}. Cada uma que se decompõe deixa dois ${NO2} (azul) e, para cada dois, um ${O2} (cinza). Toda molécula tem a mesma chance de se decompor a cada segundo, então o número que se decompõe é proporcional ao número que resta: primeira ordem.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] em função do tempo: cai pela metade a cada ${D.half} s, cada vez mais devagar.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}] (azul) aumenta duas vezes mais rápido do que [${N2O5}] diminui; [${O2}] (cinza), metade da rapidez. Juntas mostram a proporção 4 : 1 da equação.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `A tangente a [${N2O5}] neste instante. Sua inclinação, um número negativo, é Δ[${N2O5}]/Δt agora: a taxa instantânea com que ${N2O5} é consumido.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`taxa de formação de ${NO2}`, `${sci(2 * M.useRate(t))} M/s`], ["velocidade da reação", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] em três misturas de NO e ${O2}. O ensaio 2 começa com o dobro de NO do ensaio 1; o ensaio 3, com o dobro de ${O2}.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`ensaio ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "As tangentes em t = 0. Suas inclinações são menos as taxas iniciais, medidas antes de as concentrações mudarem: assim, as concentrações iniciais de cada ensaio são conhecidas exatamente.", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `A taxa de cada ensaio, k[NO]²[${O2}], conforme a reação avança; a linha marca a taxa inicial. Toda taxa diminui à medida que os reagentes são consumidos, e por isso se comparam as taxas iniciais.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] em função de t: curva. A cada ${D.half} s cai pela metade, marca de um decaimento de primeira ordem.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] em função de t: uma reta, então a reação é de primeira ordem. Sua inclinação é −k.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] em função de t: curva para cima. Uma reação de segunda ordem daria uma reta aqui.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} A e ${M.PAIRS.left[1]} B: ${M.PAIRS.left[0] * M.PAIRS.left[1]} pares A–B. Uma linha fica vermelha enquanto seu par está perto o bastante para colidir.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `O dobro de A: ${M.PAIRS.right[0] * M.PAIRS.right[1]} pares, ou seja, em média o dobro de colisões. Taxa = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["razão em relação à caixa da esquerda", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "Ozônio, angular. Seus átomos de oxigênio das pontas são fracamente ligados: o NO pode tirar um deles, se colidir pela extremidade do N e com força suficiente.", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "Monóxido de nitrogênio. A seta é sua velocidade: curta é lento. Só a terceira tentativa tem a orientação e a energia certas.", facts: s => [["esta tentativa", { wrong: "orientação errada", slow: "energia insuficiente", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "Quantas moléculas têm cada energia cinética. As curvas tênues são 300 K (mais alta) e 400 K (mais achatada, mais à direita); a escura se move entre elas. A área sob cada uma é 1.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["energia mais provável", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "As moléculas com pelo menos Eₐ. Um pequeno aumento de temperatura torna essa cauda muito maior.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["fração ≥ Eₐ", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "A energia de ativação: a menor energia de que uma colisão precisa para reagir. Ela não muda com a temperatura.", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "A energia do par reagente ao longo da reação. O pico é o estado de transição.", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "A energia de ativação: do nível dos reagentes até o estado de transição. Quanto maior, mais lenta a reação.", facts: () => [["Eₐ (direta)", `${M.PROF.Ea} kJ/mol`], ["Eₐ (inversa)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH: nível dos produtos menos o dos reagentes. Negativo: exotérmica. Não afeta a taxa.", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "Um par reagente. A maioria sobe um pouco e volta; um com energia suficiente passa pelo topo.", facts: () => [["precisa de pelo menos", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `Duas moléculas de ${NO2}. Na etapa 1, um O passa de uma para a outra: ${NO3} + NO.`, facts: () => [["etapa 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `O CO espera durante a etapa 1. Na etapa 2, ele pega um O de ${NO3}, tornando-se ${CO2} e deixando ${NO2}.`, facts: () => [["etapa 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}, o intermediário: formado na etapa 1, consumido na etapa 2, ausente da equação global.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "etapa 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "NO₃ presente"]] },
  step1: { text: "A etapa lenta. Sua lei de velocidade, k₁[NO₂]², é a lei de velocidade de toda a reação.", facts: () => [["lei de velocidade", 'k₁[NO₂]²'], ["ordem em relação ao CO", '0']] },
  step2: { text: "A etapa rápida: consome o NO₃ assim que a etapa 1 o forma, então não afeta a taxa.", facts: () => [["lei de velocidade da etapa", 'k₂[NO₃][CO]']] },
  preCurve: { text: "Uma primeira barreira baixa (a etapa rápida e reversível), um vale raso (N₂O₂ + O₂), uma segunda barreira alta (a etapa lenta).", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "O sistema cruza a primeira barreira de ida e volta muitas vezes antes de cruzar a segunda uma vez: a etapa 1 permanece em equilíbrio.", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["etapa 1, direta", `${a}`], ["etapa 1, inversa", `${b}`], ["etapa 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "Duas elevações: duas etapas elementares. O vale entre elas é o estágio intermediário, NO₃ + NO + CO.", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "A energia de ativação da etapa 1, a partir dos reagentes: a maior, então a etapa 1 determina a velocidade.", facts: () => [["lei de velocidade", 'k[NO₂]²']] },
  ea2: { text: "A energia de ativação da etapa 2, medida a partir do vale do intermediário: menor, então a etapa 2 é rápida.", facts: () => [["etapa 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "O ΔH global, a partir das entalpias de formação. É o mesmo por qualquer caminho.", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "O sistema cruza as duas barreiras, em ordem, uma vez cada.", facts: () => [] },
  uncat: { text: "O caminho sem catalisador: uma barreira alta. A bola preta tenta e volta.", facts: () => [['Eₐ', `cerca de ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "Com I⁻: duas barreiras mais baixas, uma para cada etapa do novo mecanismo. A bola vermelha passa.", facts: () => [["Eₐ (etapa lenta)", `cerca de ${M.CAT.EaCat} kJ/mol`], ["k maior por um fator de", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "As barreiras com e sem o catalisador. O catalisador reduz a Eₐ; os níveis inicial e final continuam onde estão.", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["com I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "O ΔH é fixado pelos níveis inicial e final: um catalisador não o altera.", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};

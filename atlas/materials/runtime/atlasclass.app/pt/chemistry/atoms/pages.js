// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Estrutura atômica e propriedades", sub: "o mol, a camada, o espectro",
    body: `
      <p class="lede">Os átomos são pequenos demais para serem contados um a um. A química os conta pesando e explica o que eles fazem pela posição de seus elétrons.</p>
      <p>A figura é o <b>modelo de camadas</b> de um átomo. O núcleo contém os prótons (vermelho) e os nêutrons. Os elétrons ficam em camadas ao redor dele, presos pela atração do núcleo. Como a figura acrescenta um próton e um elétron de cada vez, ela vai do hidrogênio, <i>Z</i> = 1, ao cálcio, <i>Z</i> = 20.</p>
      <p>Os elétrons da camada mais externa são os <b>elétrons de valência</b> (vermelho). São eles que um átomo perde, ganha ou compartilha, por isso decidem como um elemento se comporta.</p>
      <p>Este capítulo conta átomos com o mol, lê isótopos em um espectro de massa e calcula a composição de compostos e misturas. Depois constrói os átomos camada por camada com a lei de Coulomb, confere as camadas com espectros de fotoelétrons e explica as tendências periódicas e as cargas dos íons.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Um átomo, construído um elétron de cada vez",
  },
  {
    kicker: '1.1', title: "Contando átomos por pesagem", sub: "mols e massa molar",
    body: `
      <p class="lede">Cada prato recebe o mesmo número de átomos, carbono à esquerda e magnésio à direita. O prato do magnésio sempre pesa ${f(A.Mg / A.C)} vezes mais.</p>
      <p>Os átomos têm massas minúsculas, por isso são medidos em <b>unidades de massa atômica</b> (u): 1 u = ${sci(M.AMU_G, 5)} g. Um átomo médio de carbono tem massa de ${A.C} u, e um átomo médio de magnésio, ${A.Mg} u.</p>
      <p>Um <b>mol</b> é ${sci(M.NA, 4)} partículas, o <b>número de Avogadro</b> <i>N</i><sub>A</sub>. Ele é escolhido para que um mol de átomos tenha massa em gramas igual à massa de um átomo em u. Essa massa é a <b>massa molar</b>: ${A.C} g/mol para o carbono e ${A.Mg} g/mol para o magnésio.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>Aqui <i>n</i> é a quantidade de matéria em mols, <i>m</i> a massa, <i>M</i> a massa molar e <i>N</i> o número de partículas. Quantos átomos há em ${f(M.EX1.g)} g de magnésio?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>A massa molar de um composto é a soma das massas molares de seus átomos: H<sub>2</sub>O é 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "Números iguais de átomos, massas diferentes",
  },
  {
    kicker: '1.2', title: "Isótopos e massa atômica média", sub: "o espectro de massa de um elemento",
    body: `
      <p class="lede">Os átomos de um elemento têm todos o mesmo número de prótons, mas nem sempre o mesmo número de nêutrons. Essas versões são <b>isótopos</b> e diferem na massa.</p>
      <p>Um <b>espectro de massa</b> de um elemento mostra um pico para cada isótopo. A posição do pico é a massa do isótopo; sua altura é a <b>abundância relativa</b> do isótopo, a porcentagem dos átomos que são esse isótopo. O magnésio tem três:</p>
      <table class="data">
        <tr><th>isótopo</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>massa (u)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>abundância (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>A <b>massa atômica média</b> da tabela periódica é a média de todos os átomos, então cada isótopo conta de acordo com sua abundância:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>Na figura os átomos são contados um de cada vez. No começo os picos e a média vermelha oscilam; conforme a contagem cresce, eles se estabilizam no espectro real e em ${M.MG_AVG.toFixed(2)} u.</p>
      <p>Nenhum átomo de magnésio tem massa de ${M.MG_AVG.toFixed(2)} u: é uma média. A média fica mais perto do isótopo mais abundante. O cloro é ${M.CL_ISO[0].pct}% <sup>35</sup>Cl e ${M.CL_ISO[1].pct}% <sup>37</sup>Cl, então sua média, ${M.CL_AVG.toFixed(2)} u, fica bem mais perto de 35 que de 37.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "O espectro de massa do magnésio",
  },
  {
    kicker: '1.3', title: "Composição fixa", sub: "porcentagem em massa e a fórmula empírica",
    body: `
      <p class="lede">Um composto puro tem a mesma composição em toda amostra: os mesmos elementos na mesma proporção em massa. Esta é a <b>lei das proporções definidas</b>.</p>
      <p>A <b>porcentagem em massa</b> de um elemento em um composto é a massa desse elemento em um mol do composto dividida pela massa molar. Para o eteno, C<sub>2</sub>H<sub>4</sub>:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p>A <b>fórmula mínima</b> dá a menor razão de números inteiros entre os átomos. O eteno e o ciclopropano, C<sub>3</sub>H<sub>6</sub>, se decompõem em unidades CH<sub>2</sub>, então ambos têm a fórmula mínima CH<sub>2</sub> e as mesmas porcentagens em massa, ${M.PCT_C.toFixed(1)}% de C e ${pctH.toFixed(1)}% de H. Só os dados de massa permitem achar a fórmula mínima, não a molecular.</p>
      <p>Das porcentagens em massa de volta à fórmula: tome 100 g, de modo que cada porcentagem vira gramas; converta em mols; divida pelo menor. Um composto tem ${M.EX3.pct.C}% de C, ${M.EX3.pct.H}% de H e ${M.EX3.pct.O}% de O:</p>
      <table class="data">
        <tr><th></th><th>gramas</th><th>mols</th><th>÷ menor</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>A razão é 1 : 2 : 1, então a fórmula mínima é CH<sub>2</sub>O. A glicose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, tem essa composição.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "Dois compostos, uma fórmula empírica",
  },
  {
    kicker: '1.4', title: "Misturas variam", sub: "a composição das misturas",
    body: `
      <p class="lede">Uma <b>mistura</b> é formada por duas ou mais substâncias que não estão combinadas quimicamente. Ao contrário de um composto puro, sua composição pode variar de uma amostra para outra.</p>
      <p>A amostra da figura é uma mistura de cloreto de sódio e cloreto de potássio. Cada sal puro tem sua própria porcentagem fixa de cloro em massa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>À medida que a mistura muda, a porcentagem de cloro varia ao longo de uma reta entre esses dois valores. Se <i>x</i> é a fração em massa de NaCl:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>A análise elementar faz o caminho inverso. Uma amostra tem ${f(M.EX4.pctCl, 1)}% de Cl em massa. Então</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>logo, a amostra tem ${f(100 * M.EX4.x, 1)}% de NaCl em massa. O mesmo raciocínio permite achar a pureza de uma amostra: se uma impureza não contém nada do elemento medido, ela reduz a porcentagem em massa abaixo do valor do composto puro.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "Uma mistura cuja composição varia",
  },
  {
    kicker: '1.5', title: "Elétrons em camadas", sub: "Lei de Coulomb e configuração eletrônica",
    body: `
      <p class="lede">Um átomo é um núcleo pequeno, denso e positivo, com elétrons negativos ao redor. O número atômico <i>Z</i> é o número de prótons e, em um átomo neutro, também é o número de elétrons.</p>
      <p>O que prende um elétron é sua atração eletrostática pelo núcleo. A <b>lei de Coulomb</b> diz que a força entre duas cargas cresce com as cargas e diminui com o quadrado da distância entre elas:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>Assim, um elétron fica mais preso, e é preciso mais energia para removê-lo, quando o núcleo tem mais prótons ou quando o elétron está mais perto dele.</p>
      <p>Os elétrons ocupam <b>camadas</b> (<i>n</i> = 1, 2, 3, …) a distâncias crescentes, e cada camada tem <b>subcamadas</b>: s comporta 2 elétrons, p comporta 6. Os elétrons preenchem primeiro as subcamadas de menor energia (o <b>princípio de Aufbau</b>), na ordem 1s, 2s, 2p, 3s, 3p, 4s. O diagrama de orbitais à direita mostra cada orbital como uma caixa com no máximo dois elétrons de spins opostos. O resultado é a <b>configuração eletrônica</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>As camadas internas, completas, são os <b>elétrons de caroço</b>. Eles ficam entre o núcleo e os elétrons de valência e os <b>blindam</b>: o único elétron 3s do sódio sente seus 11 prótons parcialmente anulados por 10 elétrons de caroço, e por isso é pouco preso.</p>
      <p>A configuração de um íon decorre do seu número de elétrons: o Na<sup>+</sup> tem 10 elétrons, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>, e o Cl<sup>−</sup> tem 18, a configuração do argônio.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "Preenchimento de camadas e subcamadas",
  },
  {
    kicker: '1.6', title: "Medindo as camadas", sub: "espectroscopia de fotoelétrons",
    body: `
      <p class="lede">A espectroscopia de fotoelétrons (PES) testa diretamente o modelo de camadas. Fótons de alta energia arrancam elétrons dos átomos, e mede-se a energia de que cada elétron precisou para escapar.</p>
      <p>Essa energia é a <b>energia de ligação</b> do elétron. A energia do fóton é conhecida, então a energia cinética do elétron ao sair a fornece: energia de ligação = energia do fóton − energia cinética.</p>
      <p>Elétrons da mesma subcamada têm a mesma energia de ligação, então cada subcamada produz um pico. A <b>posição</b> do pico é sua energia de ligação: o quanto aquela subcamada é presa. Sua <b>altura</b> é proporcional ao número de elétrons nela. Silício:</p>
      <table class="data">
        <tr><th>subcamada</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>energia de ligação (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>altura relativa</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>A energia de ligação é representada crescendo para a esquerda e, na figura, em escala logarítmica, para que 178 e 0.79 caibam no mesmo eixo. Cinco picos são cinco subcamadas, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>; as alturas somam ${M.SI_ELECTRONS}, o número atômico do silício.</p>
      <p>O espectro segue a lei de Coulomb. Os elétrons 1s estão mais perto do núcleo e sem blindagem, então seu pico fica bem à esquerda. A mesma subcamada tem maior energia de ligação em um elemento com mais prótons: 1s vale ${M.PES.Na[0][1]} MJ/mol no sódio e ${M.PES.Mg[0][1]} MJ/mol no magnésio.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "O espectro de fotoelétrons do silício",
  },
  {
    kicker: '1.7', title: "Tendências periódicas", sub: "tamanho, energia de ionização e eletronegatividade",
    body: `
      <p class="lede">Ao longo de um período, os átomos ficam menores e seguram seus elétrons com mais força. Descendo em um grupo, ficam maiores e os seguram com menos força. A lei de Coulomb e o modelo de camadas explicam os dois casos.</p>
      <p><b>Ao longo de um período</b>, cada elemento tem um próton a mais, mas o novo elétron entra na mesma camada. O cerne não muda, então a blindagem quase não muda, e os elétrons de valência são puxados com mais força. <b>Descendo em um grupo</b>, cada elemento acrescenta uma camada: os elétrons de valência ficam mais longe e mais blindados por elétrons do cerne.</p>
      <table class="data">
        <tr><th>período 3</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>raio (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p>O <b>raio atômico</b> diminui ao longo de um período e aumenta descendo em um grupo. A <b>primeira energia de ionização</b>, a energia para remover um elétron de um átomo gasoso, faz o oposto: é a menor nos metais alcalinos e a maior nos gases nobres. Duas pequenas quedas, no boro e no oxigênio do período 2 (alumínio e enxofre no período 3), vêm da estrutura dos subníveis; o padrão geral é o coulombiano.</p>
      <p>A <b>eletronegatividade</b>, a atração de um átomo pelos elétrons de uma ligação que ele compartilha, acompanha a energia de ionização: aumenta ao longo de um período e diminui descendo em um grupo, de modo que o flúor é o elemento mais eletronegativo. A <b>afinidade eletrônica</b>, a variação de energia quando um átomo ganha um elétron, também tende a ficar mais favorável ao longo de um período.</p>
      <p>Os íons diferem de seus átomos em tamanho: um cátion é menor que seu átomo, por ter perdido os elétrons externos, e um ânion é maior, pois seu elétron extra é repelido pelos demais.</p>
    `,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "Raio atômico e primeira energia de ionização",
  },
  {
    kicker: '1.8', title: "Elétrons de valência formam íons", sub: "cargas e fórmulas de compostos iônicos",
    body: `
      <p class="lede">O sódio tem um elétron de valência e o cloro tem sete. Quando reagem, o sódio perde seu elétron, o cloro o ganha, e os dois íons se atraem.</p>
      <p>Para um elemento representativo, o número de elétrons de valência decorre do seu grupo, e a carga típica do seu íon decorre disso. Os metais perdem seus elétrons de valência; os não metais ganham o suficiente para completar a camada de valência. De qualquer modo, o íon tem a configuração eletrônica de um gás nobre.</p>
      <table class="data">
        <tr><th>grupo</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>elétrons de valência</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>íon</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>O sódio para em +1 porque seu próximo elétron é um elétron de caroço. Sua primeira energia de ionização é ${M.IE_NA[0]} kJ/mol, mas a segunda é ${M.IE_NA[1]} kJ/mol: esse elétron está na segunda camada, mais perto do núcleo e sem a blindagem do elétron 3s que saiu.</p>
      <p>A atração entre os íons é novamente coulombiana, e um composto iônico não tem carga líquida, então sua fórmula equilibra as cargas: NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>. Elementos do mesmo grupo formam íons de mesma carga e, portanto, compostos de mesma forma: Na<sub>2</sub>O e K<sub>2</sub>O, MgCl<sub>2</sub> e CaCl<sub>2</sub>.</p>
      <p>No sólido, íons de cargas opostas se cercam em uma <b>rede cristalina</b>: no cloreto de sódio, cada Na<sup>+</sup> tem seis vizinhos Cl<sup>−</sup>, e cada Cl<sup>−</sup> tem seis Na<sup>+</sup>.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "Um elétron se move; dois íons se atraem",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "Duas balanças. Cada prato desce em proporção à massa de sua pilha, então o prato do magnésio sempre desce cerca de duas vezes mais.", facts: s => { const n = M.moleN(s.c); return [["cada pilha", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `Átomos de carbono, massa média de ${A.C} u cada. Um mol deles tem massa de ${A.C} g. Cada bolinha representa ${M.MOLE.per} mol.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `Átomos de magnésio, massa média de ${A.Mg} u cada, ou seja, ${A.Mg} g por mol. O mesmo número de átomos da pilha de carbono, com ${f(A.Mg / A.C)} vezes a massa.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["razão de massa Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "Um pico para cada isótopo do magnésio. Conforme mais átomos são contados, as alturas se aproximam das abundâncias dos isótopos.", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} u)`, t ? `${n[k]} de ${t} contados` : '—']); } },
  avg: { text: `A linha vermelha é a massa média dos átomos contados até agora; a linha azul fina é a massa atômica média, ${M.MG_AVG.toFixed(2)} u. A média é ponderada pela abundância, por isso fica perto do ²⁴Mg.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["íons contados", `${t}`], ["média acumulada", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["massa atômica média", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "Eteno, C₂H₄: dois carbonos unidos por uma ligação dupla, com dois hidrogênios em cada um. Ele se separa em duas unidades CH₂.", facts: () => [["massa molar", `${f(M.molar(M.ETHENE))} g/mol`], ["fórmula empírica", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "Ciclopropano, C₃H₆: um anel de três carbonos, com dois hidrogênios em cada um. Três unidades CH₂: uma molécula diferente com a mesma composição do eteno.", facts: () => [["massa molar", `${f(M.molar(M.CYCLO))} g/mol`], ["fórmula empírica", 'CH₂'], ["% C", M.PCT_C.toFixed(1)]] },
  massbar: { text: "A massa de um composto CH₂, dividida por elemento. Toda amostra de eteno, e toda amostra de ciclopropano, tem essa divisão: a lei das proporções definidas.", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "Uma mistura de unidades de fórmula de NaCl (Na⁺ vermelho) e KCl (K⁺ azul), cada uma com seu Cl⁻. Os números oscilam: uma mistura não tem composição fixa.", facts: s => { const k = M.mixK(s.c); return [["unidades de NaCl", `${k}`], ["unidades de KCl", `${M.MIX.units - k}`], ["NaCl em massa", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Porcentagem de Cl contra porcentagem de NaCl em massa: uma reta do KCl puro (${M.CL_KCL.toFixed(2)} %) ao NaCl puro (${M.CL_NACL.toFixed(2)} %). O ponto vermelho é a amostra.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl em massa", `${F(100 * x, 1)} %`], ["Cl em massa", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "Prótons (vermelhos) e nêutrons, reunidos em um núcleo com cerca de 10⁻¹⁵ m de diâmetro, muito menor que o átomo. A carga dos prótons é o que prende os elétrons.", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["nêutrons (isótopo mais comum)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "Os elétrons internos preenchem as camadas mais internas. Ficam entre o núcleo e os elétrons de valência e os blindam de parte da carga do núcleo.", facts: s => shellFacts(s, (z, sh, nv) => [["elétrons internos", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["camadas preenchidas", `${nv}`]]) },
  valence: { text: "Elétrons de valência, na camada ocupada mais externa. Mais distantes do núcleo e blindados pelo cerne, são os mais fáceis de remover e participam das ligações.", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ["camada de valência", `n = ${nv + 1}`], ["elétrons de valência", `${sh[nv]}`]]) },
  orbitals: { text: "Cada caixa é um orbital, com dois elétrons de spins opostos. As subcamadas são preenchidas em ordem de energia; em uma subcamada p, os elétrons se distribuem um por caixa antes de se emparelharem.", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "Um átomo de silício: 14 elétrons em três camadas, 1s² 2s² 2p⁶ 3s² 3p². Cada fóton que o atinge arranca um elétron.", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["elétrons de valência", '4']] },
  photo: { text: "Fótons de energia conhecida (vermelho) chegam; elétrons (azul) saem. Cada elétron sai com a energia do fóton menos sua energia de ligação, então os elétrons lentos estavam fortemente ligados.", facts: s => { const n = M.pesCounts(s.c); return [["elétrons detectados", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "O espectro de fotoelétrons: um pico por subcamada. Da esquerda para a direita: 1s, 2s, 2p, 3s, 3p. O pico 2p é três vezes maior que os outros: seis elétrons contra dois.", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "Átomos em escala pelo raio covalente: períodos 2 e 3 na horizontal, potássio e cálcio abaixo. Cada raio diminui ao longo do período e aumenta ao descer em cada grupo.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["elétrons de valência", `${M.valence(e)}`], ["camada de valência", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "Primeira energia de ionização em função do número atômico. Picos nos gases nobres, vales nos metais alcalinos, um dente de serra que sobe ao longo de cada período.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `Sódio, 2, 8, 1. Ele perde seu único elétron 3s (${M.IE_NA[0]} kJ/mol) e se torna Na⁺, com a configuração do neônio e uma camada a menos, por isso é menor.`, facts: () => [["raio do átomo", `${M.RADIUS.Na} pm`], ["raio do Na⁺", `${M.ION_R.Na} pm`]] },
  cl: { text: "Cloro, 2, 8, 7. Ele ganha um elétron para completar a terceira camada e se torna Cl⁻, com a configuração do argônio; o elétron extra o torna maior.", facts: () => [["raio do átomo", `${M.RADIUS.Cl} pm`], ["raio do Cl⁻", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "O elétron que se move: o elétron 3s do sódio, o mais fracamente preso. Ele termina na terceira camada do cloro, completando-a com oito.", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "no sódio" : t < 4 ? 'crossing' : t < 5 ? "no cloro" : "íons se atraindo"]]; } },
  lattice: { text: "Cloreto de sódio sólido: Na⁺ (vermelho) e Cl⁻ se alternam em três direções, e cada íon tem seis vizinhos de carga oposta. A fórmula NaCl é a proporção, 1 : 1.", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["vizinhos de cada íon", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs

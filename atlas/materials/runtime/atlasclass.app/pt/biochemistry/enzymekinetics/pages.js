// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Enzimas", sub: "com que rapidez, e como desacelerá-las",
    body: `
      <p class="lede">Quase toda reação em uma célula é catalisada por uma enzima. Sem elas, a maioria levaria anos; com elas, milissegundos.</p>
      <p>A figura acompanha a energia livre de uma reação do substrato (S) ao produto (P). O cinza é o caminho sem a enzima; o vermelho é o caminho com ela. Ambos começam e terminam nos mesmos níveis: a enzima muda a velocidade da reação, não até onde ela vai.</p>
      <p>Este capítulo pergunta como uma enzima reduz a barreira e depois mede o resultado. A <b>equação de Michaelis–Menten</b> descreve como a velocidade depende da concentração de substrato, com duas constantes, <i>K</i><sub>m</sub> e <i>V</i><sub>max</sub>, que caracterizam toda enzima. Representadas de outra maneira, essas constantes revelam como atuam os <b>inibidores</b>, entre eles muitos medicamentos. O capítulo termina com as enzimas que não seguem a equação simples: as enzimas <b>alostéricas</b> que controlam as vias metabólicas.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "Dois caminhos sobre a barreira",
  },
  {
    kicker: '3.1', title: "Reduzindo a barreira", sub: "ligando o estado de transição",
    body: `
      <p class="lede">A velocidade de uma reação depende da altura de sua barreira, a energia de ativação Δ<i>G</i><sup>‡</sup>. Uma enzima a reduz ligando o estado de transição com mais força que o substrato.</p>
      <p>A constante de velocidade cai exponencialmente com a barreira, de modo que cada ${f1(M.perTenfold)} kJ/mol de barreira removidos a ${M.T} K tornam a reação dez vezes mais rápida:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>Exemplo resolvido.</b> Na figura, a enzima reduz a barreira de ${B.uncat} para ${B.cat} kJ/mol, ou seja, em ${ddG} kJ/mol. A velocidade aumenta por <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)}. As enzimas reais aceleram as reações por fatores de 10<sup>6</sup> a 10<sup>17</sup>.</p>
      <p>O Δ<i>G</i> global (${B.dG} kJ/mol aqui) não muda, e portanto o equilíbrio não muda: uma enzima acelera a reação direta e a inversa pelo mesmo fator.</p>
      <p>Como um sítio ativo consegue isso:</p>
      <ul>
        <li><b>Energia de ligação.</b> Muitas interações fracas com o substrato só se completam no estado de transição, pagando pela distorção e mantendo os grupos reagentes no lugar certo.</li>
        <li><b>Catálise ácido-base.</b> Cadeias laterais como a da histidina doam ou recebem prótons.</li>
        <li><b>Catálise covalente.</b> Uma cadeia lateral forma uma ligação covalente de curta duração com o substrato. Na quimotripsina, a Ser195 ataca a ligação peptídica, tornada reativa pela His57 e pelo Asp102: a <b>tríade catalítica</b>.</li>
        <li>Os <b>íons metálicos</b> orientam os substratos e estabilizam cargas.</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "Uma energia de ativação menor",
  },
  {
    kicker: '3.2', title: "Cinética de Michaelis–Menten", sub: "velocidade em função do substrato",
    body: `
      <p class="lede">A enzima liga o substrato e depois o converte: E + S ⇌ ES → E + P. Conforme [S] aumenta, mais enzima fica ocupada, até que toda ela esteja, e a velocidade se estabiliza.</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> é a <b>velocidade inicial</b>, medida antes que muito produto se acumule. <b><i>V</i><sub>max</sub></b> é a velocidade com todas as moléculas de enzima ocupadas. <b><i>K</i><sub>m</sub></b>, a constante de Michaelis, é a concentração de substrato que dá metade de <i>V</i><sub>max</sub>: com [S] = <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2.</p>
      <p>A equação se apoia na <b>hipótese do estado estacionário</b>: [ES] permanece constante porque se forma tão depressa quanto se desfaz. Então <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>. Quando <i>k</i><sub>2</sub> é muito menor que <i>k</i><sub>−1</sub>, <i>K</i><sub>m</sub> se aproxima da constante de dissociação de ES, e um <i>K</i><sub>m</sub> baixo indica ligação forte; em geral, porém, ele não é uma afinidade pura.</p>
      <ul>
        <li>Com [S] muito menor que <i>K</i><sub>m</sub>, a velocidade é quase proporcional a [S] (primeira ordem).</li>
        <li>Com [S] muito maior que <i>K</i><sub>m</sub>, a velocidade é quase <i>V</i><sub>max</sub> seja qual for [S] (ordem zero).</li>
      </ul>
      <p><b>Exemplo resolvido.</b> A enzima da figura (hipotética) tem <i>K</i><sub>m</sub> = ${K.Km} µM e <i>V</i><sub>max</sub> = ${K.Vmax} µM/s. Em [S] = ${S4} µM, quatro vezes <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s, ${Math.round(v4 / K.Vmax * 100)}% de <i>V</i><sub>max</sub>.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "A curva de Michaelis–Menten",
  },
  {
    kicker: '3.3', title: "Renovação e eficiência", sub: "kcat e kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub> depende de quanta enzima está presente. Divida-a por isso e você obtém uma propriedade da própria enzima: quantos substratos um sítio ativo converte por segundo.</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> é o <b>número de renovação</b>. <b>Exemplo resolvido.</b> A <i>V</i><sub>max</sub> da figura, de ${K.Vmax} µM/s com ${M.E_TOTAL} µM de enzima, dá <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>: cada molécula de enzima produz ${M.kcat.toLocaleString('en-US')} produtos por segundo, um a cada ${1000 / M.kcat} ms.</p>
      <table class="data">
        <tr><th>enzima</th><th>substrato</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>Em uma célula, os substratos costumam estar bem abaixo de <i>K</i><sub>m</sub>. Nesse caso a velocidade é <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S], de modo que <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>, a <b>constante de especificidade</b>, mede o desempenho de uma enzima com pouco substrato e compara sua preferência entre dois substratos.</p>
      <p>Ela não pode exceder a taxa com que enzima e substrato se encontram por difusão, cerca de 10<sup>8</sup> a 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>. Algumas enzimas, entre elas a acetilcolinesterase, a anidrase carbônica, a fumarase e a triose fosfato isomerase, chegam perto: convertem quase todo substrato que tocam. São <b>cataliticamente perfeitas</b>.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "Um sítio ativo, em ciclos de renovação",
  },
  {
    kicker: '3.4', title: "O gráfico de duplo recíproco", sub: "Lineweaver–Burk",
    body: `
      <p class="lede">Tomar o inverso dos dois lados da equação de Michaelis–Menten transforma sua curva em uma reta, o que facilita a leitura de <i>K</i><sub>m</sub> e <i>V</i><sub>max</sub>.</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>Represente 1/<i>v</i><sub>0</sub> em função de 1/[S]:</p>
      <ul>
        <li>o <b>intercepto no eixo y</b> é 1/<i>V</i><sub>max</sub> (substrato infinito);</li>
        <li>o <b>intercepto no eixo x</b> é −1/<i>K</i><sub>m</sub>;</li>
        <li>a <b>inclinação</b> é <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>.</li>
      </ul>
      <p>Para a enzima da figura: intercepto em y 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, intercepto em x −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, inclinação ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s.</p>
      <p>O gráfico tem um ponto fraco: os pontos com [S] mais baixa são os menos precisos e caem mais longe, onde puxam mais a reta. Hoje <i>K</i><sub>m</sub> e <i>V</i><sub>max</sub> são ajustados diretamente à curva por computador. O gráfico de duplo recíproco sobrevive porque mostra num relance como um inibidor atua, e isso é o tema da próxima página.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "Os inversos formam uma reta",
  },
  {
    kicker: '3.5', title: "Inibidores", sub: "competitivo, incompetitivo, misto e irreversível",
    body: `
      <p class="lede">Um inibidor reversível se liga à enzima e a solta. O ponto onde se liga decide qual constante ele altera, e cada tipo deixa sua marca própria no gráfico de duplo recíproco.</p>
      <p>Defina <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub> (para a ligação a E) e <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′ (para a ligação a ES).</p>
      <table class="data">
        <tr><th>inibidor</th><th>liga-se a</th><th><i>K</i><sub>m</sub> aparente</th><th><i>V</i><sub>max</sub> aparente</th><th>retas</th></tr>
        <tr><td>competitivo</td><td>E (o sítio ativo)</td><td><i>αK</i><sub>m</sub></td><td>inalterada</td><td>se cruzam no eixo y</td></tr>
        <tr><td>incompetitivo</td><td>somente ES</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>paralelas</td></tr>
        <tr><td>misto</td><td>E e ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>se cruzam à esquerda do eixo y</td></tr>
      </table>
      <p>Um inibidor <b>competitivo</b> pode ser superado pela competição: com [S] suficientemente alta, a enzima ainda alcança <i>V</i><sub>max</sub>. O envenenamento por metanol é tratado assim, com o etanol competindo pela álcool desidrogenase. A inibição mista com <i>α</i> = <i>α</i>′ é chamada de <b>não competitiva</b>: <i>V</i><sub>max</sub> diminui, mas <i>K</i><sub>m</sub> não muda.</p>
      <p><b>Exemplo resolvido.</b> Um inibidor competitivo com <i>K</i><sub>I</sub> = ${M.KI} µM está presente a 10 µM, de modo que <i>α</i> = 1 + 10/${M.KI} = ${alphaI}. O <i>K</i><sub>m</sub> aparente dobra para ${kmApp} µM; <i>V</i><sub>max</sub> continua ${K.Vmax} µM/s.</p>
      <p>Os inibidores <b>irreversíveis</b> se ligam por ligação covalente ou se prendem com tanta força que nunca saem. A aspirina acetila uma serina da ciclo-oxigenase; a penicilina acila a transpeptidase que constrói as paredes celulares bacterianas.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "Como os inibidores movem as retas",
  },
  {
    kicker: '3.6', title: "Enzimas reguladoras", sub: "controle alostérico e interruptores covalentes",
    body: `
      <p class="lede">As enzimas que controlam uma via não seguem a cinética de Michaelis–Menten. Suas curvas são sigmoides, e outras moléculas as deslocam.</p>
      <p>Uma enzima <b>alostérica</b> costuma ter várias subunidades e sítios ativos que cooperam, como os hemes da hemoglobina. Sua velocidade sobe abruptamente em uma faixa estreita de [S], de modo que uma pequena mudança no substrato causa uma grande mudança na velocidade. Como sua curva não é uma hipérbole, a concentração de meia velocidade máxima é chamada de <i>K</i><sub>0.5</sub>, e não de <i>K</i><sub>m</sub>.</p>
      <p>Os <b>efetores</b> (moduladores) se ligam em <b>sítios reguladores</b> afastados do sítio ativo. Um ativador estabiliza a forma ativa e desliza a curva para a esquerda; um inibidor a desliza para a direita. Na figura (números hipotéticos), <i>K</i><sub>0.5</sub> varia entre ${M.ALLO.act} e ${M.ALLO.inh} mM. Com ${M.ALLO.K} mM de substrato, a velocidade oscila de ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% a ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% de <i>V</i><sub>max</sub> sem nenhuma mudança no substrato.</p>
      <p>Muitas vezes o inibidor é o próprio produto final da via: a <b>inibição por retroalimentação</b>. Em <i>E. coli</i>, o CTP, fim da via das pirimidinas, inibe a aspartato transcarbamoilase, sua primeira etapa exclusiva; o ATP a ativa, mantendo em equilíbrio o suprimento de purinas e pirimidinas.</p>
      <p>As enzimas também são ligadas e desligadas por <b>modificação covalente</b>, sobretudo a fosforilação de serina, treonina ou tirosina por quinases (removida por fosfatases); pelo corte de um <b>zimogênio</b> inativo na enzima ativa (tripsinogênio em tripsina); e pela mudança da quantidade de enzima que a célula produz.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "Os efetores deslocam a curva",
  },
];

export const PLATES = {
  uncat: { text: "A reação sem enzima: uma barreira alta, de modo que poucas moléculas a atravessam por segundo.", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "A mesma reação no sítio ativo: a barreira é mais baixa porque a enzima liga firmemente o estado de transição.", facts: () => [["Ea", `${B.cat} kJ/mol`], ["mais rápido em", sci(up)]] },
  ea: { text: "Energias de ativação, medidas dos reagentes ao topo de cada elevação.", facts: () => [["reduzida em", `${ddG} kJ/mol`], ["por fator de 10", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "A variação global de energia livre: inalterada pela enzima, de modo que o equilíbrio não muda.", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "A velocidade inicial em cada concentração de substrato. Hiperbólica: primeira ordem com [S] baixa, ordem zero com [S] alta.", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax: toda a enzima ocupada. A curva se aproxima dela, mas nunca a alcança.", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km: a concentração de substrato que dá metade de Vmax.", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "Uma molécula de enzima. A maior parte dela é o andaime que mantém o sítio ativo em forma.", facts: () => [["ciclos de renovação até agora", `${LIVE.made}`]] },
  site: { text: "O sítio ativo: uma cavidade revestida de cadeias laterais que ligam o substrato e catalisam.", facts: () => [["na figura", `um ciclo de renovação a cada ${M.ES.step} s`]] },
  substrates: { text: "O substrato (azul) se difunde para dentro e se liga; o produto (vermelho) é liberado e o sítio fica livre de novo.", facts: () => [] },
  none: { text: "A enzima sem inibidor em um gráfico de duplo recíproco.", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "Inibidor competitivo: liga-se ao sítio ativo da enzima livre. O Km aparente aumenta por α; Vmax não muda, de modo que as retas se cruzam no eixo y.", facts: s => [['α', f2(M.alphaNow(s.c))], ["Km aparente", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "Inibidor incompetitivo: liga-se somente ao complexo ES. Km e Vmax diminuem por α′, de modo que a inclinação não muda e as retas são paralelas.", facts: s => [['α′', f2(M.alphaNow(s.c))], ["Vmax aparente", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "Uma enzima alostérica sem efetor ligado: uma curva sigmoide.", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "A mesma enzima com um efetor ligado. Os ativadores diminuem K0.5; os inibidores o aumentam.", facts: s => [["K0.5 agora", `${f1(M.kNow(s.c))} mM`]] },
};

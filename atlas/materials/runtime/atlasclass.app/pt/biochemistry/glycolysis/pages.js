// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Glicólise", sub: "glicose dividida, ATP produzido, NAD⁺ consumido",
    body: `
      <p class="lede">A glicólise divide uma glicose em dois piruvatos em dez etapas, no citosol de quase todas as células da Terra. Ela não precisa de oxigênio e rende dois ATP.</p>
      <p>A figura acompanha os seis carbonos da glicose (pretos) ao longo da via. Nas cinco primeiras etapas, a <b>fase preparatória</b>, a célula <i>gasta</i> dois ATP para colocar fosfatos (vermelhos) no açúcar e depois o corta em duas metades de três carbonos. Nas cinco últimas, a <b>fase de rendimento</b>, cada metade é oxidada e rende dois ATP, quatro ao todo, e um NADH.</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>Este capítulo começa com a contabilidade de energia livre que faz o metabolismo funcionar, percorre a via, encontra as três etapas que definem sua direção e sua velocidade, acompanha o que acontece com o NADH quando não há oxigênio e termina com a via que corre no sentido oposto: a <b>gliconeogênese</b>.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "A glicose, descendo dez etapas",
  },
  {
    kicker: '4.1', title: "Energia livre e ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">Uma reação só avança se sua variação de energia livre for negativa. Em uma célula, essa variação depende das concentrações, e não apenas do valor padrão de uma tabela.</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° é a variação em condições bioquímicas padrão (1 M de tudo, pH 7). <i>Q</i> é a razão entre produtos e reagentes realmente presentes. No equilíbrio, Δ<i>G</i> = 0.</p>
      <p>O <b>ATP</b> transporta energia livre entre reações. Remover seu fosfato terminal (γ) libera muita energia: Δ<i>G</i>′° = ${A.dG0} kJ/mol (<i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)} a 37 °C). Seus produtos são estabilizados pela ressonância e por menos aglomeração de carga negativa.</p>
      <p><b>Exemplo resolvido.</b> Em uma hemácia humana, [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM. A 37 °C, <i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>A célula mantém o ATP muito longe do equilíbrio com o ADP, de modo que sua hidrólise libera muito mais que o valor da tabela. Essa é a energia livre que a célula gasta.</p>
      <p><b>Acoplamento.</b> Uma reação desfavorável avança quando compartilha um intermediário com uma favorável, de modo que os dois Δ<i>G</i> se somam. Glicose + P<sub>i</sub> → glicose 6-fosfato (+13.8 kJ/mol) não acontece; glicose + ATP → glicose 6-fosfato + ADP acontece (${M.STEPS[0][3]} kJ/mol), a primeira etapa da glicólise.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "O ATP, perdendo e recuperando seu fosfato γ",
  },
  {
    kicker: '4.2', title: "As dez etapas", sub: "investir dois ATP, receber quatro",
    body: `
      <p class="lede">Cada etapa é catalisada por sua própria enzima. A lógica é aprisionar a glicose, dividi-la em partes iguais e depois transferir grupos fosfato ao ADP.</p>
      <table class="data">
        <tr><th>etapa</th><th>enzima</th><th>o que acontece</th></tr>
        <tr><td>1</td><td>hexoquinase</td><td>o ATP fosforila a glicose, aprisionando-a na célula</td></tr>
        <tr><td>2</td><td>fosfo-hexose isomerase</td><td>glicose 6-P em frutose 6-P</td></tr>
        <tr><td>3</td><td>fosfofrutoquinase-1</td><td>segundo ATP gasto: frutose 1,6-bisfosfato (a etapa de compromisso)</td></tr>
        <tr><td>4</td><td>aldolase</td><td>o açúcar de seis carbonos cortado em duas trioses</td></tr>
        <tr><td>5</td><td>triose fosfato isomerase</td><td>DHAP em gliceraldeído 3-P, de modo que as duas metades prosseguem</td></tr>
        <tr><td>6</td><td>gliceraldeído 3-P desidrogenase</td><td>oxidação: NAD<sup>+</sup> em NADH, e P<sub>i</sub> adicionado</td></tr>
        <tr><td>7</td><td>fosfoglicerato quinase</td><td>o 1,3-BPG dá um fosfato ao ADP: ATP</td></tr>
        <tr><td>8</td><td>fosfoglicerato mutase</td><td>o fosfato passa de C-3 para C-2</td></tr>
        <tr><td>9</td><td>enolase</td><td>retirada de água: fosfoenolpiruvato (PEP)</td></tr>
        <tr><td>10</td><td>piruvato quinase</td><td>o PEP dá seu fosfato ao ADP: ATP</td></tr>
      </table>
      <p>As etapas 6 a 10 ocorrem duas vezes por glicose. As etapas 7 e 10 são <b>fosforilação em nível de substrato</b>: um fosfato passado diretamente de um substrato de alta energia ao ADP. O balanço: −2 ATP nas etapas 1 e 3, +2 na etapa 7 e +2 na etapa 10, um saldo de <b>2 ATP</b>, mais <b>2 NADH</b> da etapa 6.</p>
      <p>O piruvato ainda guarda a maior parte da energia da glicose. Com oxigênio, ele segue para o ciclo do ácido cítrico (Capítulo 5); sem oxigênio, é reduzido (página 4.5).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "O balanço: −2, +4",
  },
  {
    kicker: '4.3', title: "Quais etapas decidem", sub: "longe do equilíbrio e perto dele",
    body: `
      <p class="lede">O que importa em uma célula é o Δ<i>G</i>, e não o Δ<i>G</i>′°. Medidas em hemácias, sete etapas da glicólise estão perto do equilíbrio e três estão longe dele.</p>
      <table class="data">
        <tr><th>etapa</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>Δ<i>G</i> em uma hemácia</th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>Perto do equilíbrio</b> (Δ<i>G</i> próximo de 0): essas etapas correm no sentido para o qual as concentrações as empurram. A aldolase é o caso mais marcante: Δ<i>G</i>′° = +${ald[3]} kJ/mol, fortemente desfavorável no papel, mas ${sgn(ald[4])} kJ/mol na célula, porque seus produtos são mantidos em concentração muito baixa (dois produtos de um substrato tornam <i>Q</i> pequeno).</p>
      <p><b>Longe do equilíbrio</b>: as etapas 1 (hexoquinase), 3 (fosfofrutoquinase-1) e 10 (piruvato quinase). Elas são efetivamente irreversíveis, dão à via sua direção e são onde ela é <b>regulada</b>: mudar a atividade de uma enzima perto do equilíbrio quase não alteraria o fluxo, mas essas três o controlam.</p>
      <p>Ao longo de toda a via, os valores de Δ<i>G</i>′° da tabela (contando as etapas 6–10 duas vezes) somam ${f1(M.sumDG0)} kJ/mol, e os Δ<i>G</i>, ${f1(M.sumDG)} kJ/mol. A glicólise é favorável do começo ao fim.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "ΔG de cada etapa, em uma hemácia",
  },
  {
    kicker: '4.4', title: "Regulação da glicólise", sub: "a fosfofrutoquinase-1 lê a energia da célula",
    body: `
      <p class="lede">A célula acelera a glicólise quando precisa de ATP e a desacelera quando tem bastante. O principal ponto de controle é a fosfofrutoquinase-1 (PFK-1), a primeira etapa exclusiva da glicólise.</p>
      <ul>
        <li>O <b>ATP</b> é ao mesmo tempo substrato da PFK-1 e inibidor alostérico: em alta concentração ele se liga a um sítio regulador e aumenta o <i>K</i><sub>0.5</sub> da enzima para a frutose 6-fosfato. Na figura (números hipotéticos), <i>K</i><sub>0.5</sub> oscila entre ${M.PFK.lowATP} e ${M.PFK.highATP} mM.</li>
        <li>O <b>AMP</b> e o <b>ADP</b>, que aumentam à medida que o ATP é usado, eliminam a inibição. Como a adenilato quinase mantém 2 ADP ⇌ ATP + AMP perto do equilíbrio, uma pequena queda do ATP causa um grande aumento relativo do AMP: um sinal sensível.</li>
        <li>O <b>citrato</b>, sinal de que o ciclo do ácido cítrico está cheio, inibe a PFK-1.</li>
        <li>A <b>frutose 2,6-bisfosfato</b>, produzida quando o açúcar no sangue está alto (sinalizado pela insulina), é um ativador potente no fígado.</li>
      </ul>
      <p>Com ${M.PFK.highATP / 2} mM de frutose 6-fosfato, a enzima opera a ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% do seu máximo com ATP baixo e a ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% com ATP alto.</p>
      <p>As outras duas etapas irreversíveis também são reguladas: a hexoquinase é inibida pelo seu próprio produto, a glicose 6-fosfato; a piruvato quinase é inibida pelo ATP e pela alanina e ativada pela frutose 1,6-bisfosfato (ativação <b>anterógrada</b>, vinda da etapa que a precede).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "O ATP desacelera a PFK-1",
  },
  {
    kicker: '4.5', title: "Fermentação", sub: "regenerando o NAD⁺ sem oxigênio",
    body: `
      <p class="lede">A etapa 6 precisa de NAD<sup>+</sup>, e a célula tem apenas um pouco. Sem oxigênio para reoxidar o NADH, a glicólise pararia em segundos, a menos que a célula encontrasse outro modo de se livrar dos elétrons.</p>
      <p>A resposta é entregá-los ao piruvato. Na <b>fermentação láctica</b> (músculo em uma corrida de velocidade, hemácias, muitas bactérias), a lactato desidrogenase reduz o piruvato a lactato:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>A figura mostra o ciclo: o NAD<sup>+</sup> (branco) recebe elétrons na GAPDH e vira NADH (azul); o NADH os entrega ao piruvato na LDH e volta a ser NAD<sup>+</sup>. Nenhum NADH líquido é produzido, e a célula mantém os <b>2 ATP</b> por glicose da glicólise.</p>
      <p>Na <b>fermentação alcoólica</b> (leveduras), o piruvato é primeiro descarboxilado a acetaldeído, liberando CO<sub>2</sub>, e o acetaldeído é reduzido a etanol pelo NADH. O CO<sub>2</sub> faz o pão crescer; o etanol está na cerveja e no vinho.</p>
      <p>Dois ATP por glicose é um rendimento pequeno. A oxidação completa da glicose com oxigênio rende cerca de 30 a 32 (Capítulo 6), de modo que uma célula em fermentação consome glicose cerca de quinze vezes mais depressa para obter o mesmo ATP. O lactato produzido pelo músculo vai para o fígado, que o transforma de volta em glicose: o <b>ciclo de Cori</b>.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ e NADH, girando sem parar",
  },
  {
    kicker: '4.6', title: "Gliconeogênese", sub: "produzir glicose contornando as etapas irreversíveis",
    body: `
      <p class="lede">O fígado e os rins produzem glicose a partir de piruvato, lactato, glicerol e da maioria dos aminoácidos. Eles usam ao contrário as sete etapas reversíveis da glicólise e enzimas novas para contornar as três que não podem ser revertidas.</p>
      <table class="data">
        <tr><th>desvio</th><th>enzimas</th><th>contorna</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>O primeiro desvio exige duas etapas e dois compartimentos: a piruvato carboxilase, na mitocôndria, usa ATP para adicionar CO<sub>2</sub> e formar oxaloacetato; a PEP carboxiquinase gasta GTP para removê-lo de novo e formar PEP. Gastar energia duas vezes é o que torna favorável o sentido inverso.</p>
      <p><b>O custo.</b> Dois piruvatos para uma glicose exigem ${M.GNG.atp} ATP, ${M.GNG.gtp} GTP e ${M.GNG.nadh} NADH, contra os 2 ATP e 2 NADH que a glicólise rende no sentido oposto. As quatro ligações fosfoanidrido a mais são o preço de fazer os dois sentidos correrem a favor do gradiente.</p>
      <p><b>Regulação recíproca.</b> Se as duas vias funcionassem ao mesmo tempo, a célula apenas queimaria ATP em um <b>ciclo fútil</b>. Por isso os sinais que aceleram uma desaceleram a outra: a frutose 2,6-bisfosfato e o AMP ativam a PFK-1 e inibem a frutose 1,6-bisfosfatase; o acetil-CoA ativa a piruvato carboxilase e inibe a oxidação do piruvato.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "Três desvios refazem o caminho da via",
  },
];

export const PLATES = {
  adenosine: { text: "Adenosina: a base adenina ligada ao açúcar ribose. Os fosfatos pendem do carbono 5′ da ribose.", facts: () => [] },
  phosphates: { text: "Os fosfatos α e β. No ADP, o fosfato β é o fim da cadeia.", facts: () => [] },
  gamma: { text: "O fosfato γ: transferido para outra molécula ou liberado como fosfato inorgânico (Pi).", facts: () => [["ΔG°′ de hidrólise", `${A.dG0} kJ/mol`], ["ΔG em uma hemácia", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "A mesma reação, duas variações de energia livre: com 1 M de tudo e nas concentrações que a célula mantém.", facts: () => [["ATP, ADP, Pi", `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: "Os dez intermediários da glicose ao piruvato. Todos depois da glicose carregam um fosfato, que os mantém dentro da célula.", facts: () => [] },
  carbons: { text: "Os seis carbonos da glicose. Depois da aldolase e da triose fosfato isomerase, duas moléculas idênticas de três carbonos seguem juntas.", facts: s => { const t = M.tally(s.c); return [["etapas concluídas", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "Energia que entra e sai, por glicose: 2 ATP gastos (vermelho), 4 ATP e 2 NADH produzidos (azul).", facts: s => { const t = M.tally(s.c); return [["ATP líquido", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "Os três desvios que a gliconeogênese faz em torno das etapas irreversíveis da glicólise.", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "Hexoquinase, fosfofrutoquinase-1 e piruvato quinase: ΔG fortemente negativo na célula. Elas definem a direção e são reguladas.", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "As outras etapas: ΔG próximo de zero, de modo que as mesmas enzimas servem à gliconeogênese no sentido inverso.", facts: () => [] },
  lowATP: { text: "PFK-1 com ATP baixo: alta afinidade pela frutose 6-fosfato, e a glicólise funciona.", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "PFK-1 com ATP alto: o ATP no sítio regulador reduz sua afinidade, e a glicólise desacelera.", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "A PFK-1 conforme a carga energética da célula sobe e desce.", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "O caminho do NAD⁺: reduzido na glicólise, reoxidado pela fermentação.", facts: () => [] },
  gapdh: { text: "Gliceraldeído 3-fosfato desidrogenase, etapa 6: a única oxidação da glicólise.", facts: () => [['makes', "2 NADH por glicose"]] },
  ldh: { text: "Lactato desidrogenase: o piruvato recebe os elétrons do NADH e se torna lactato.", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺ (branco) e NADH (azul): um só transportador, levando elétrons da GAPDH à LDH.", facts: () => [] },
};

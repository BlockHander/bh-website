// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Herança mendeliana", sub: "segregação, distribuição independente e probabilidade",
    body: `
      <p class="lede">Os genes vêm em pares, e cada genitor transmite ao acaso um de cada par. Quase tudo neste capítulo decorre dessa única frase e das regras da probabilidade.</p>
      <p>Gregor Mendel descobriu isso com ervilhas de jardim. Publicou seus resultados em 1866, e eles foram ignorados até que três botânicos, Hugo de Vries, Carl Correns e Erich von Tschermak, encontraram os mesmos padrões em 1900.</p>
      <p>O capítulo começa com um gene, depois dois, depois qualquer número, e mostra como prever um cruzamento e como testar uma previsão contra contagens. Em seguida, trata de genes cujos alelos se misturam, matam ou mascaram uns aos outros, e de como ler a herança em uma árvore genealógica.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "A lei da segregação", sub: "um alelo de cada genitor",
    body: `
      <p class="lede">Mendel cruzou ervilhas de sementes lisas de linhagem pura com ervilhas de sementes rugosas. Toda semente F<sub>1</sub> era lisa. Quando as plantas F<sub>1</sub> se autofecundaram, a F<sub>2</sub> teve cerca de 3 lisas : 1 rugosa. Ele viu o mesmo em todas as sete características que estudou:</p>
      <table class="data">
        <tr><th>característica</th><th>dominante</th><th>recessiva</th><th>proporção</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>todas as sete</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>Sua explicação: cada planta carrega duas cópias de um fator hereditário, hoje chamado <b>gene</b>, e as cópias podem ser diferentes. As versões são os <b>alelos</b>: <i>R</i> (lisa) e <i>r</i> (rugosa). Os dois alelos de uma planta <b>segregam-se</b> em gametas diferentes, de modo que uma planta <i>Rr</i> produz gametas <i>R</i> e <i>r</i> em números iguais. Os gametas se combinam ao acaso.</p>
      <p>O quadro da figura é um <b>quadro de Punnett</b>: os óvulos na lateral, os espermatozoides no alto e cada célula uma fecundação igualmente provável. Os genótipos saem na proporção de 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>. Como <i>R</i> é <b>dominante</b>, <i>RR</i> e <i>Rr</i> têm a mesma aparência, e os fenótipos ficam em 3 : 1.</p>
      <p>Uma semente lisa pode ser <i>RR</i> ou <i>Rr</i>. Um <b>cruzamento-teste</b> com o recessivo <i>rr</i> distingue os dois casos: <i>RR</i> × <i>rr</i> dá todas lisas, e <i>Rr</i> × <i>rr</i> dá 1 lisa : 1 rugosa.</p>
      <p>A base física é a meiose: os dois alelos ficam nos dois membros de um par de cromossomos homólogos, que vão para gametas diferentes na meiose I.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "Um cruzamento monoíbrido",
  },
  {
    kicker: '1.2', title: "Distribuição independente", sub: "o método das ramificações",
    body: `
      <p class="lede">Genes em cromossomos diferentes se distribuem de forma independente: o alelo de um gene que um gameta recebe não diz nada sobre o alelo do outro gene que ele recebe.</p>
      <p>Assim, um cruzamento de dois genes são dois cruzamentos de um gene ao mesmo tempo, e as probabilidades se multiplicam. Em <i>Aa Bb</i> × <i>Aa Bb</i>, P(<i>A</i>_) = 3/4 e P(<i>B</i>_) = 3/4, logo</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>e os quatro fenótipos aparecem na proporção 9 : 3 : 3 : 1. A figura desenha isso como um <b>diagrama de ramificações</b>: uma bifurcação por gene, cada ramo ponderado por sua probabilidade, e a probabilidade de uma folha é o produto ao longo do seu caminho.</p>
      <p>O método funciona onde os quadros de Punnett não funcionam. Para três genes, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>genes heterozigotos nos dois genitores</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>tipos de gameta</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>genótipos entre os descendentes</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>fenótipos (dominância completa)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>células no quadro de Punnett</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>Duas regras fazem todo o trabalho. <b>Regra do produto</b>: para eventos independentes, P(A e B) = P(A) P(B). <b>Regra da soma</b>: para eventos mutuamente exclusivos, P(A ou B) = P(A) + P(B). A chance de um heterozigoto em <i>Aa</i> × <i>Aa</i> é 1/4 + 1/4 = 1/2: <i>A</i> do óvulo e <i>a</i> do espermatozoide, ou o contrário.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "As probabilidades se multiplicam ao longo de um ramo",
  },
  {
    kicker: '1.3', title: "A binomial", sub: "quantos filhos de uma família",
    body: `
      <p class="lede">Dois portadores de uma condição recessiva têm 1/4 de chance de que cada filho seja afetado, de forma independente. Qual é a chance de que exatamente dois de seus quatro filhos sejam?</p>
      <p>Uma ordem, digamos afetado, afetado, não afetado, não afetado, tem probabilidade (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256. Mas os dois filhos afetados podem ser quaisquer dois dos quatro, e existem C(4, 2) = 6 ordens assim, todas mutuamente exclusivas:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>Em geral, se cada uma de <i>n</i> tentativas independentes tem sucesso com probabilidade <i>p</i>,</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>afetados de 4</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>probabilidade (/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>As cinco chances somam 1. A família mais provável tem um filho afetado, e não o número “esperado” 4 × 1/4 = 1: as proporções descrevem grandes números, e uma família de quatro é pequena.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "Famílias de quatro filhos, por número de afetados",
  },
  {
    kicker: '1.4', title: "Testando uma proporção", sub: "o teste de qui-quadrado de aderência",
    body: `
      <p class="lede">As contagens nunca coincidem exatamente com uma proporção. O <b>teste de qui-quadrado</b> pergunta se a diferença é pequena o bastante para ser acaso.</p>
      <p>A F<sub>2</sub> diíbrida de Mendel teve ${M.NTOT} sementes. A hipótese nula é que os genes se distribuem de forma independente, de modo que as classes devem estar em 9 : 3 : 3 : 1, e a contagem esperada de uma classe é ${M.NTOT} vezes sua fração:</p>
      <table class="data">
        <tr><th>classe</th><th>observado <i>o</i></th><th>esperado <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>São 4 classes, então os <b>graus de liberdade</b> = 4 − 1 = ${M.DF}. O valor crítico para df = 3 com <i>p</i> = 0.05 é ${M.CRIT[3]}. Aqui o χ² está muito abaixo dele (<i>p</i> ≈ ${f(M.P_VALUE)}): não rejeitamos a distribuição independente.</p>
      <p>Duas ressalvas. O teste usa <b>contagens</b>, nunca porcentagens, porque as mesmas porcentagens com mais sementes são uma evidência mais forte. E ele exige que toda contagem esperada seja de pelo menos 5, aproximadamente.</p>
      <p>Um χ² grande significa que os dados não se ajustam; não diz por quê. Genes ligados (capítulo 2), um alelo letal ou sementes que morreram de forma desigual podem aumentá-lo.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "Observado e esperado",
  },
  {
    kicker: '1.5', title: "A dominância e suas exceções", sub: "mistura, ambos e morte",
    body: `
      <p class="lede">A dominância é uma relação entre os efeitos de dois alelos sobre um fenótipo, não uma propriedade de um alelo. As sete características de Mendel mostraram, por acaso, dominância completa.</p>
      <p><b>Dominância incompleta:</b> o heterozigoto é intermediário. Bocas-de-leão vermelhas (<i>C</i><sup>R</sup><i>C</i><sup>R</sup>) cruzadas com brancas (<i>C</i><sup>W</sup><i>C</i><sup>W</sup>) dão rosadas, e rosa × rosa dá 1 vermelha : 2 rosa : 1 branca. A proporção fenotípica é a proporção genotípica, porque cada genótipo tem aparência diferente. Um alelo <i>C</i><sup>R</sup> produz metade do pigmento de dois.</p>
      <p><b>Codominância:</b> o heterozigoto mostra os dois. Nos grupos sanguíneos ABO, <i>I</i><sup>A</sup> e <i>I</i><sup>B</sup> colocam, cada um, seu próprio açúcar nas hemácias, então <i>I</i><sup>A</sup><i>I</i><sup>B</sup> é do tipo AB, e ambos são dominantes sobre <i>i</i>. Três alelos dão ${M.genotypeCount(3)} genótipos, mas ${M.ABO.phenotypes} fenótipos (A, B, AB, O). Com <i>n</i> alelos de um gene há <i>n</i>(<i>n</i> + 1)/2 genótipos.</p>
      <p><b>Alelos letais:</b> em 1905, Lucien Cuénot descobriu que camundongos amarelos cruzados entre si davam filhotes amarelos e não amarelos na proporção de 2 : 1, nunca 3 : 1, e que não existia linhagem pura de amarelos. O alelo amarelo <i>A</i><sup>Y</sup> (escrito <i>Y</i> na figura) é dominante para a cor da pelagem, mas recessivo para a morte: os embriões <i>YY</i> morrem, eliminando o 1/4 que seria <i>YY</i>.</p>
      <p>Cada um desses casos altera uma proporção, e cada um continua mendeliano: os alelos se segregam como antes, só os fenótipos são diferentes.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "Bocas-de-leão rosadas e camundongos que faltam",
  },
  {
    kicker: '1.6', title: "Epistasia", sub: "um gene mascara outro",
    body: `
      <p class="lede">Quando dois genes atuam em uma mesma via, um pode esconder o efeito do outro. Isso é a <b>epistasia</b>, e ela distribui os 16 quadrados de um cruzamento diíbrido em menos classes.</p>
      <p>Na figura, os 16 quadrados de <i>Aa Bb</i> × <i>Aa Bb</i> continuam os mesmos; só muda a regra que transforma um genótipo em fenótipo.</p>
      <table class="data">
        <tr><th>interação</th><th>exemplo</th><th>proporção</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>Epistasia recessiva:</b> em cães labradores, <i>B</i> (preto) é dominante sobre <i>b</i> (chocolate), mas um cão <i>ee</i> não consegue depositar pigmento escuro nos pelos e é amarelo, seja qual for o seu gene <i>B</i>. Os 3 <i>B</i>_<i>ee</i> e o 1 <i>bbee</i> se fundem: 9 : 3 : 4.</p>
      <p><b>Epistasia recessiva duplicada:</b> dois genes produzem, cada um, uma enzima de uma mesma via até o pigmento roxo. Qualquer um dos dois em homozigose recessiva interrompe a via, então só <i>C</i>_<i>P</i>_ é roxo: 9 : 7. Bateson e Punnett cruzaram duas ervilhas-de-cheiro brancas e obtiveram plantas F<sub>1</sub> roxas, porque cada genitor tinha a via interrompida em uma etapa diferente.</p>
      <p><b>Epistasia dominante:</b> na abóbora de verão, um <i>W</i> dominante produz fruto branco, seja qual for o outro gene; nas plantas <i>ww</i>, <i>Y</i>_ é amarelo e <i>yy</i> é verde: 12 : 3 : 1.</p>
      <p>Uma proporção modificada é uma pista sobre uma via: 9 : 7 indica duas etapas em linha, e qualquer uma delas pode falhar.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "Dezesseis quadrados, quatro proporções",
  },
  {
    kicker: '1.7', title: "Heredogramas", sub: "a herança lida em uma família",
    body: `
      <p class="lede">Os cruzamentos humanos não podem ser planejados, então os geneticistas leem o <b>heredograma</b> de uma família: quadrados para homens, círculos para mulheres, símbolos preenchidos para pessoas afetadas e gerações em algarismos romanos.</p>
      <table class="data">
        <tr><th>padrão</th><th>sinais</th></tr>
        <tr><td>autossômico recessivo</td><td>filhos afetados de pais não afetados; salta gerações; os dois sexos por igual</td></tr>
        <tr><td>autossômico dominante</td><td>toda pessoa afetada tem um genitor afetado; cerca de metade dos filhos de um genitor afetado é afetada</td></tr>
        <tr><td>recessivo ligado ao X</td><td>quase só homens, aparentados por mães não afetadas; nunca de pai para filho</td></tr>
        <tr><td>dominante ligado ao X</td><td>um pai afetado a transmite a todas as filhas e a nenhum filho</td></tr>
      </table>
      <p>Na figura, II-1 é afetado embora seus pais não sejam: a característica é recessiva e os dois pais são <i>Aa</i>. Sua irmã II-2 não é afetada, então não é <i>aa</i>. Dos três resultados restantes, igualmente prováveis, <i>AA</i>, <i>Aa</i>, <i>aA</i>, dois a tornam portadora:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>O parceiro dela é um portador conhecido. Para o filho do casal ser afetado, ela precisa ser portadora e os dois precisam transmitir <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>Dois refinamentos importam em famílias reais. A <b>penetrância</b> é a fração das pessoas com um genótipo que chega a mostrar o fenótipo; um alelo dominante com 80% de penetrância pode parecer saltar uma geração. A <b>expressividade</b> é a intensidade com que ele se manifesta em quem o mostra.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "Um heredograma autossômico recessivo",
  },
];

export const PLATES = {
  monoGametes: { text: "Os gametas de uma planta Rr, óvulos na lateral e espermatozoides no alto: metade carrega R (vermelho, dominante), metade r (branco).", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Cada célula é uma fecundação, todas igualmente prováveis: um alelo do óvulo, um do espermatozoide.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} de 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Os descendentes: sementes RR e Rr são lisas, rr rugosas.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "Uma bifurcação por gene. A bifurcação de A se divide em 3/4 A_ e 1/4 aa; cada um de seus ramos se divide então do mesmo modo para B, de forma independente.", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "genes em cromossomos diferentes"]] },
  leaves: { text: "A probabilidade de cada folha é o produto ao longo do seu caminho, em dezesseis avos.", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "A chance de k de 4 filhos serem afetados quando cada um é afetado com probabilidade 1/4.", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "Exatamente dois de quatro: cada ordem tem probabilidade (1/4)²(3/4)² = 9/256, e as seis ordens se alternam acima do gráfico.", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "As contagens de Mendel das quatro classes de sementes, somadas enquanto a figura avança.", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "O que 9 : 3 : 3 : 1 prevê para o mesmo número de sementes.", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "O χ² cresce com as contagens, desenhado em escala contra o valor crítico para df = 3 com p = 0.05.", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["χ² até agora", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["χ² final", f(M.CHI2, 3)], ["valor crítico", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "A F₂ de bocas-de-leão vermelha × branca. Os heterozigotos rosa produzem metade do pigmento; cada genótipo tem sua própria cor.", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Camundongos Yy × Yy. O quarto YY morre como embrião, então os filhotes que nascem são 2 amarelos : 1 não amarelo.", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["amarelos nascidos", '2/3'], ["não amarelos nascidos", '1/3']] },
  epiGrid: { text: "Os 16 genótipos de um cruzamento diíbrido. Eles nunca mudam; o que muda é a regra que os distribui em fenótipos.", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "Quantos dos 16 quadrados caem em cada fenótipo segundo a regra atual.", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "Dois pais não afetados com um filho afetado: os dois têm de ser portadores, então a característica é recessiva.", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA ou Aa"]] },
  pedRisk: { text: "A chance de o filho deles ser aa: II-2 precisa ser portadora (2/3), e os dois pais precisam transmitir a (1/4).", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};

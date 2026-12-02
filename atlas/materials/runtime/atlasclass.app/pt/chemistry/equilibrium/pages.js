// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Equilíbrio", sub: "direta e inversa, em equilíbrio",
    body: `
      <p class="lede">Muitas reações não se completam. Elas acontecem nos dois sentidos ao mesmo tempo e se estabilizam onde as duas direções têm o mesmo ritmo: um <b>equilíbrio químico</b>.</p>
      <p>A caixa contém ${AB.N} moléculas que começam como A (azul). A se transforma em B (vermelho), e B volta a se transformar em A: A ⇌ B. No início, só a reação direta pode acontecer. Conforme B se acumula, a reação inversa acelera, até que A se transforme em B exatamente tantas vezes quanto B se transforma em A.</p>
      <p>A partir daí, as contagens quase não mudam, cerca de ${AB.N * AE} de A para ${AB.N * BE} de B, mas moléculas individuais ainda se convertem. Por fora nada parece diferente, mas as reações não pararam.</p>
      <p>Este capítulo descreve o equilíbrio, mede-o com <i>Q</i> e <i>K</i>, calcula as quantidades no equilíbrio, prevê como um equilíbrio responde a uma perturbação e aplica as mesmas ideias a sais que se dissolvem em água.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "A ⇌ B em uma caixa fechada",
  },
  {
    kicker: '7.1', title: "O equilíbrio é dinâmico", sub: "velocidades iguais, quantidades constantes",
    body: `
      <p class="lede">Um processo reversível atinge o <b>equilíbrio</b> quando as velocidades direta e inversa são iguais. As quantidades passam a ficar constantes, embora os dois processos continuem.</p>
      <p>A água em uma garrafa fechada evapora e condensa; um sal em uma solução saturada se dissolve e precipita; um gás sobre um líquido se dissolve e escapa. Cada um alcança um estado estacionário apenas em um sistema fechado, de onde nada pode sair.</p>
      <p>Na figura, A ⇌ B segue no sentido direto com velocidade <i>k</i><sub>f</sub>[A] e no sentido inverso com velocidade <i>k</i><sub>r</sub>[B], com</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>Em <i>t</i> = 0, [A] = ${AB.total.toFixed(2)} M e [B] = 0: a velocidade direta é ${f(M.rateF(AB.total), 3)} M/s e a inversa é 0. À medida que A é consumido, a velocidade direta diminui; à medida que B se acumula, a velocidade inversa aumenta. Elas se igualam em ${f(M.RATE_EQ, 3)} M/s, com [A] = ${f(AE)} M e [B] = ${f(BE)} M.</p>
      <p>São iguais as <i>velocidades</i>, não as <i>concentrações</i>: aqui há três vezes mais B do que A. No equilíbrio, todos os reagentes e produtos estão presentes, e as propriedades observáveis (cor, pressão, massa de sólido) deixam de mudar.</p>
    `,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "As velocidades se igualam, as concentrações se estabilizam",
  },
  {
    kicker: '7.2', title: "Em que sentido a reação ocorre", sub: "o sentido mais rápido vence, até as velocidades se igualarem",
    body: `
      <p class="lede">Se a velocidade direta é maior que a inversa, os reagentes se convertem em produtos no total. Se a inversa é maior, os produtos se convertem em reagentes. Se são iguais, não há mudança líquida: o sistema está em equilíbrio.</p>
      <p>A figura executa a mesma reação duas vezes, partindo de lados opostos:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>velocidade direta</th><th>velocidade inversa</th><th>mudança líquida</th></tr>
        <tr><td>execução 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>execução 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>As velocidades estão em M/s. A execução 1 produz B, a execução 2 produz A, e ambas terminam com [A] = ${f(AE)} M e [B] = ${f(BE)} M. O mesmo equilíbrio é alcançado de qualquer direção, desde que haja os mesmos átomos no mesmo volume e à mesma temperatura.</p>
      <p>Em um gráfico de concentração por tempo, o equilíbrio é onde todas as curvas ficam planas. As curvas não precisam se cruzar: um cruzamento só marca o instante em que duas concentrações por acaso são iguais.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "Duas execuções, um só equilíbrio",
  },
  {
    kicker: '7.3', title: "O quociente de reação e K", sub: "onde uma mistura está e para onde ela vai",
    body: `
      <p class="lede">Para uma reação <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D, o <b>quociente de reação</b> é produtos sobre reagentes, cada um elevado ao seu coeficiente:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> pode ser calculado a qualquer momento. No equilíbrio, ele assume um valor fixo, a <b>constante de equilíbrio</b> <i>K</i>, que depende apenas da reação e da temperatura. Para gases, as pressões parciais dão <i>Q</i><sub>p</sub> e <i>K</i><sub>p</sub>.</p>
      <p><b>Sólidos puros e líquidos puros ficam de fora</b>, assim como a água como solvente: suas concentrações não mudam. Para CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), <i>K</i><sub>c</sub> = [CO<sub>2</sub>] e <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>.</p>
      <p>Comparar <i>Q</i> com <i>K</i> mostra para que lado a mistura evolui:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>produtos de menos: sentido direto</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>produtos demais: sentido inverso</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>em equilíbrio: sem mudança líquida</td></tr>
      </table>
      <p>Na figura (escala logarítmica), a execução 1 começa com <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} e sobe; a execução 2 começa com ${f(M.Qab(S2), 0)} e desce. Ambas param em <i>K</i> = [B]/[A] = ${M.K_AB}. Os valores de <i>K</i> são escritos sem unidades.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q tende a K",
  },
  {
    kicker: '7.4', title: "Calculando K", sub: "a partir das quantidades medidas no equilíbrio",
    body: `
      <p class="lede">Meça todas as concentrações (ou pressões parciais) quando o sistema estiver em equilíbrio, coloque-as na expressão, e o resultado é <i>K</i>.</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) a 430 °C, três experimentos com diferentes condições iniciais (M):</p>
      <table class="data">
        <tr><th></th><th>início [${H2}], [${I2}], [HI]</th><th>equilíbrio [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>Para o experimento 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>Todos os experimentos dão o mesmo <i>K</i>, dentro da precisão dos dados, quaisquer que sejam as quantidades iniciais, mesmo partindo só de HI. As barras da figura se estabilizam nesses valores.</p>
      <p><b>A partir de pressões.</b> Um frasco de ${N2O4} e ${NO2} em equilíbrio tem <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm e <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm, então <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "Três inícios, um só K",
  },
  {
    kicker: '7.5', title: "O valor de K", sub: "qual lado é favorecido",
    body: `
      <p class="lede">Um <i>K</i> grande significa que os produtos são favorecidos no equilíbrio; um <i>K</i> pequeno significa que os reagentes são.</p>
      <p>Para A ⇌ B, <i>K</i> = [B]/[A] é a razão entre as moléculas no equilíbrio. Cada caixa contém ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>As moléculas continuam trocando de lugar, um A por um B, então a razão se mantém. Os valores reais de <i>K</i> variam muito mais:</p>
      <table class="data">
        <tr><th>reação, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>Quando <i>K</i> ≫ 1, a reação vai praticamente até o fim; quando <i>K</i> ≪ 1, quase não se forma produto.</p>
      <p><i>K</i> não diz nada sobre a velocidade. Hidrogênio e oxigênio podem ficar misturados por anos; <i>K</i> diz apenas onde chegariam.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9, 1 e 1/9",
  },
  {
    kicker: '7.6', title: "Combinando equilíbrios", sub: "inverter, multiplicar, somar",
    body: `
      <p class="lede">Quando as reações são invertidas, multiplicadas ou somadas, suas constantes de equilíbrio mudam segundo três regras:</p>
      <table class="data">
        <tr><th>mudança na equação</th><th>novo <i>K</i></th></tr>
        <tr><td>inverter</td><td>1/<i>K</i></td></tr>
        <tr><td>multiplicar todos os coeficientes por <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>somar duas equações</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>Cada uma decorre da expressão. Inverter vira a fração de cabeça para baixo. Dobrar os coeficientes eleva ao quadrado cada termo. Somar junta as duas frações, e a espécie em comum se cancela.</p>
      <p><b>Exemplo.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>Na escala logarítmica da figura, somar reações soma suas setas, inverter vira uma delas, e dobrar empilha uma cópia.</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "K em escala logarítmica",
  },
  {
    kicker: '7.7', title: "Concentrações no equilíbrio", sub: "a tabela ICE",
    body: `
      <p class="lede">Dados <i>K</i> e as quantidades iniciais, uma <b>tabela ICE</b> (inicial, variação, equilíbrio) permite encontrar as quantidades no equilíbrio.</p>
      <p>O experimento 1 de 7.4 começa com ${HX[0][0].toFixed(3)} M de ${H2} e de ${I2}. Seja <i>x</i> M de ${H2} que reagem; os coeficientes definem as variações:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>Logo, [${H2}] = [${I2}] = ${p3(eh)} M e [HI] = ${p3(ec)} M, os valores medidos em 7.4.</p>
      <p><b>Quando <i>K</i> é pequeno.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, a partir de ${M.SMALL.n0.toFixed(2)} M de ${N2O4}: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. Pouco reage, então tome ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. Isso é ${f(M.SMALL.pct, 1)}% de ${M.SMALL.n0.toFixed(2)}, pequeno o bastante para confiar na aproximação (a resposta exata é ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "Inicial, variação, equilíbrio",
  },
  {
    kicker: '7.8', title: "Visualizando o equilíbrio", sub: "contando partículas",
    body: `
      <p class="lede">Um diagrama de partículas de uma caixa fechada pode ser lido como dados: conte cada tipo de partícula e calcule <i>Q</i>.</p>
      <p>Para A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g), <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]). Cada concentração é uma contagem dividida pelo volume. Como há duas moléculas de cada lado, os volumes se cancelam e as contagens podem ser usadas diretamente:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "outra mistura"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>A caixa do meio está em equilíbrio: ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. Todas as caixas têm os mesmos ${2 * M.PART.boxes[0][0]} átomos de A e ${2 * M.PART.boxes[0][1]} átomos de B, arranjados de forma diferente.</p>
      <p>A caixa da esquerda (<i>Q</i> = 0 &lt; <i>K</i>) vai formar AB. A caixa da direita (<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>) vai transformar AB de volta em A<sub>2</sub> e B<sub>2</sub>, perdendo um par de AB por vez até igualar à do meio.</p>
      <p>Um diagrama no equilíbrio sempre mostra partículas de reagentes e de produtos; a quantidade de cada uma reflete o valor de <i>K</i>.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB, contagem",
  },
  {
    kicker: '7.9', title: "Princípio de Le Châtelier", sub: "um equilíbrio reage contra a perturbação",
    body: `
      <p class="lede"><b>Princípio de Le Châtelier</b>: se um sistema em equilíbrio é perturbado, ele se desloca no sentido que desfaz em parte a perturbação.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) tem Δ<i>H</i>° = +57.2 kJ/mol: a reação direta é endotérmica. ${NO2} é marrom e ${N2O4} é incolor, então cada deslocamento aparece como uma mudança de cor. A figura aplica três perturbações (M):</p>
      <table class="data">
        <tr><th>perturbação</th><th>deslocamento</th><th>novo [${N2O4}], [${NO2}]</th></tr>
        <tr><td>adicionar ${NO2}</td><td>para ${N2O4}</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>reduzir o volume à metade</td><td>para menos moléculas de gás: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>aumentar a temperatura</td><td>no sentido endotérmico: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>O ${NO2} adicionado é consumido só em parte: [${NO2}] se estabiliza acima do valor inicial. Reduzir o volume à metade dobra as duas concentrações, e o deslocamento então remove parte do excesso de aglomeração.</p>
      <p>Outras perturbações:</p>
      <table class="data">
        <tr><td>retirar um produto ou adicionar um reagente</td><td>desloca para os produtos</td></tr>
        <tr><td>diminuir a temperatura</td><td>desloca no sentido exotérmico</td></tr>
        <tr><td>adicionar um catalisador</td><td>sem deslocamento; o equilíbrio é atingido mais cedo</td></tr>
        <tr><td>adicionar um gás inerte a volume constante</td><td>sem deslocamento; nenhuma concentração muda</td></tr>
        <tr><td>mudar o volume quando os dois lados têm o mesmo número de mols de gás</td><td>sem deslocamento</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "Três perturbações, três deslocamentos",
  },
  {
    kicker: '7.10', title: "Le Châtelier por meio de Q", sub: "uma perturbação move Q ou K, e o sistema a acompanha",
    body: `
      <p class="lede">Todo deslocamento de 7.9 é a regra de 7.3: uma perturbação faz <i>Q</i> ≠ <i>K</i>, e a reação prossegue até que voltem a ser iguais.</p>
      <p>Para ${N2O4} ⇌ 2${NO2}, <i>Q</i> = [${NO2}]²/[${N2O4}], e <i>K</i> = ${M.NO.K1.toFixed(2)} na temperatura inicial.</p>
      <table class="data">
        <tr><th>perturbação</th><th><i>Q</i> logo depois</th><th><i>K</i></th><th>então</th></tr>
        <tr><td>adicionar ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: sentido inverso</td></tr>
        <tr><td>reduzir o volume à metade</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: sentido inverso</td></tr>
        <tr><td>aquecer</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: sentido direto</td></tr>
      </table>
      <p>Reduzir o volume à metade dobra todas as concentrações. O numerador é elevado ao quadrado e o denominador não, então <i>Q</i> dobra: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>Mudar concentrações ou volume muda <i>Q</i>, mas não <i>K</i>. Só uma mudança de temperatura muda <i>K</i>. Aqui, aquecer aumenta <i>K</i>, porque a reação direta é endotérmica. Em uma reação exotérmica, aquecer diminui <i>K</i>.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q afastado de K e de volta",
  },
  {
    kicker: '7.11', title: "Equilíbrios de solubilidade", sub: "o produto de solubilidade, Kps",
    body: `
      <p class="lede">Em uma <b>solução saturada</b>, o sólido se dissolve tão rápido quanto seus íons se recombinam sobre ele. A constante de equilíbrio é o <b>produto de solubilidade</b>, <i>K</i><sub>ps</sub>.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). O sólido fica fora da expressão:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p>A <b>solubilidade molar</b> <i>s</i> é o número de mols de sólido que se dissolvem por litro. Cada mol de AgCl fornece um ${AG} e um ${CL}, então <i>s</i>² = <i>K</i><sub>ps</sub> e <i>s</i> = ${sci(M.S_AGCL, 3)} M.</p>
      <p><b>Proporções diferentes.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>ps</sub> = ${sci(M.KSP.Ag2CrO4)}. Com [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i> e [${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> tem o menor <i>K</i><sub>ps</sub>, mas se dissolve mais. Ordene as solubilidades pelo <i>K</i><sub>ps</sub> apenas para sais com a mesma proporção de íons; caso contrário, compare <i>s</i>.</p>
      <p>O caminho inverso também funciona: uma solubilidade medida fornece o <i>K</i><sub>ps</sub>.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "AgCl saturado",
  },
  {
    kicker: '7.12', title: "O efeito do íon comum", sub: "um íon já presente diminui a solubilidade",
    body: `
      <p class="lede">Um sal é menos solúvel em uma solução que já contém um de seus íons.</p>
      <p>Dissolva AgCl em NaCl ${M.KSP.NaCl.toFixed(2)} M em vez de água. O ${CL} do NaCl desloca AgCl(s) ⇌ ${AG} + ${CL} para o sólido, como Le Châtelier prevê. O <i>K</i><sub>ps</sub> não muda; a solubilidade, sim:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> é tão pequeno que ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}. Na água, <i>s</i> = ${sci(M.S_AGCL, 2)} M, então o íon comum reduz a solubilidade cerca de ${Math.round(M.COMMON_RATIO / 100) * 100} vezes.</p>
      <p>Na figura, o béquer da direita está cheio de ${CL} e Na<sup>+</sup>, e o ${AG} que sai do cristal logo é capturado de novo.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl em água e em NaCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["direta − inversa", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `Uma caixa fechada: nada entra nem sai, então as ${AB.N} moléculas só podem se transformar umas nas outras. Um sistema fechado é o que permite a uma reação reversível atingir o equilíbrio.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "Moléculas de A, o reagente. Cada uma se transforma em B ao acaso, com uma chance proporcional a kf; quanto mais A, mais rápido B se forma.", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["velocidade direta kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "Moléculas de B, o produto. Cada uma volta a ser A com uma chance proporcional a kr. Uma molécula que acabou de mudar incha por um instante.", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["velocidade inversa kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] diminui e [B] aumenta até que ambos se estabilizem nas linhas tracejadas. No equilíbrio, permanecem constantes, mas não iguais.", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["no equilíbrio", `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: "A velocidade direta kf[A] diminui à medida que A é consumido; a velocidade inversa kr[B] aumenta à medida que B se acumula. Onde se encontram, não há mais variação líquida: é o equilíbrio.", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["no equilíbrio", `${f(M.RATE_EQ, 3)} M/s cada`]]; } },
  run1: { text: "A rodada 1 começa com principalmente A. A velocidade direta é maior, então B se forma, até que as velocidades se igualem.", facts: s => dirQ(s.c, 0) },
  run2: { text: "A rodada 2 começa com principalmente B. A velocidade inversa é maior, então A se forma. Termina onde a rodada 1 termina.", facts: s => dirQ(s.c, 1) },
  kline: { text: `K, o valor que Q assume no equilíbrio: ${M.K_AB} para esta reação nesta temperatura. Abaixo da linha, Q < K e a reação segue no sentido direto; acima dela, no sentido inverso.`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["[B]/[A] no equilíbrio", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "Experimento 1: quantidades iguais de H₂ e I₂, sem HI. O HI se forma até que Q atinja K.", facts: hiF(0) },
  exp2: { text: "Experimento 2: o dobro de H₂ em relação a I₂. Quase todo o I₂ é consumido, mas resulta o mesmo K.", facts: hiF(1) },
  exp3: { text: "Experimento 3: só HI. Q começa infinito e a reação segue no sentido inverso, até o mesmo K.", facts: hiF(2) },
  ice: { text: "Experimento 1 ao longo do tempo. H₂ e I₂ diminuem juntos (inícios iguais, coeficientes iguais); o HI aumenta duas vezes mais rápido.", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "A linha C da tabela ICE: H₂ e I₂ perdem x cada um, e HI ganha 2x, pelos coeficientes 1 : 1 : 2.", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["[H₂] no equilíbrio", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9: nove vezes mais B do que A no equilíbrio. Os produtos são favorecidos.", facts: magF(0) },
  oneK: { text: "K = 1: quantidades iguais de A e B no equilíbrio.", facts: magF(1) },
  smallK: { text: "K = 1/9: nove vezes mais A do que B. Os reagentes são favorecidos, mas sempre há algum produto.", facts: magF(2) },
  step1: { text: "Reação (1), A ⇌ B. Sua seta é log K₁: inverter a reação inverte o sinal, dobrar a reação dobra o valor.", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "Reação (2), B ⇌ C, ou uma segunda cópia da reação (1). Somada após a reação (1).", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "A reação global. Em escala logarítmica, seu K é a soma das setas acima: somar reações multiplica seus valores de K.", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "Só A₂ e B₂: Q = 0, menor que K, então AB vai se formar.", facts: partF(0) },
  equil: { text: "No equilíbrio: as quantidades que dão Q = K. As moléculas continuam reagindo, mas AB se forma tão rápido quanto se decompõe.", facts: partF(1) },
  other: { text: "Os mesmos átomos com mais AB do que no equilíbrio: Q > K, então AB vai se decompor em A₂ e B₂.", facts: partF(2) },
  n2o4: { text: "N₂O₄, incolor. Ele aumenta quando se adiciona NO₂ e quando o volume é reduzido à metade; diminui quando a mistura é aquecida.", facts: noF },
  no2: { text: "NO₂, marrom. Dois se formam a partir de cada N₂O₄, absorvendo calor. Cada perturbação o altera, e o sistema desfaz parcialmente a mudança.", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]. Adicionar NO₂ ou reduzir o volume à metade leva Q acima de K; a reação então segue no sentido inverso até Q = K.", facts: noF },
  kno: { text: "K não muda com variações de concentração e de volume. O aquecimento o aumenta, porque a reação direta é endotérmica; então Q fica abaixo de K e mais NO₂ se forma.", facts: () => [["K antes do aquecimento", f(M.NO.K1)], ["K depois do aquecimento", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "AgCl saturado em água pura: sólido no fundo, íons em solução, dissolvendo e precipitando na mesma velocidade.", facts: () => [["Kps", sciP(M.KSP.AgCl)], ["solubilidade molar", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "AgCl sólido, uma rede iônica. Sua \"concentração\" nunca muda, por isso fica fora do Kps; qualquer quantidade de sólido serve, desde que haja um pouco.", facts: () => [["Kps = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "Ag⁺ (azul) e Cl⁻ (vermelho) em solução. Íons deixam o cristal e outros voltam a se depositar nele; numa solução saturada, as duas velocidades são iguais.", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "AgCl saturado em NaCl 0.10 M. Mesmo Kps, bem menos AgCl dissolvido.", facts: () => [["Kps", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "AgCl sólido na solução de NaCl. Menos íons saem dele, porque qualquer Ag⁺ que saia logo encontra um Cl⁻.", facts: () => [["solubilidade aqui", `${sciP(M.S_COMMON)} M`], ["em água", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "Os poucos íons Ag⁺. Com [Cl⁻] fixada perto de 0.10 M pelo NaCl, [Ag⁺] tem de ser Kps/0.10.", facts: () => [["[Ag⁺] = Kps/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "Na⁺ (cinza) e Cl⁻ do NaCl dissolvido. O Cl⁻ é o íon comum; o Na⁺ não participa.", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["queda da solubilidade", `cerca de ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs

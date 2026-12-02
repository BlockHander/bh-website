// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Ácidos e bases", sub: "prótons, doados e recebidos",
    body: `
      <p class="lede">Um ácido doa um próton, um íon H<sup>+</sup>. Uma base recebe um. Toda reação deste capítulo é esse único movimento.</p>
      <p>Na figura, o hidróxido de sódio pinga de uma bureta no ácido acético. Cada OH<sup>−</sup> retira um próton de uma molécula de ${HA}, e o gráfico registra o pH conforme a base entra: devagar no início, depois uma subida repentina quando o ácido acaba, e então devagar de novo.</p>
      <p>O capítulo começa com a água, que passa prótons para si mesma, e com a escala de pH. Depois vêm os ácidos fortes e fracos, como a estrutura define a força de um ácido, as titulações e os tampões: misturas que mantêm o pH estável quando se adiciona ácido ou base. Termina mostrando como o pH muda o que se dissolve.</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Uma titulação, enquanto acontece",
  },
  {
    kicker: '8.1', title: "Água, pH e pOH", sub: "a água transfere um próton para si mesma",
    body: `
      <p class="lede">Na água pura, de vez em quando uma molécula passa um próton para outra:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>A constante de equilíbrio é a <b>constante de autoionização da água</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>Na água pura os íons aparecem em pares, então [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M. Uma solução é <b>neutra</b> quando os dois são iguais, <b>ácida</b> quando [${H3O}] é maior e <b>básica</b> quando [${OH}] é maior. Toda solução aquosa contém os dois íons, e o produto deles é sempre <i>K</i><sub>w</sub>.</p>
      <p>Concentrações tão pequenas são dadas em logaritmos: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]. Aplicando −log a <i>K</i><sub>w</sub>, obtém-se pH + pOH = 14.00 a 25 °C: as barras vermelha e azul da figura sempre somam 14. Uma unidade de pH é um fator de 10 em [${H3O}].</p>
      <p><b>Exemplo.</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M. Um pH tem tantas casas decimais quanto a concentração tem algarismos significativos.</p>
      <table class="data">
        <tr><th>temperatura</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>pH da água pura</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>A ionização absorve calor, então <i>K</i><sub>w</sub> cresce com a temperatura. A água a 50 °C tem pH ${f(M.neutralPH(M.KW_T[2][1]))} e continua neutra, porque [${H3O}] ainda é igual a [${OH}]. pH 7 só significa neutro a 25 °C.</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "Autoionização e a escala de pH",
  },
  {
    kicker: '8.2', title: "Ácidos e bases fortes", sub: "ionizados completamente",
    body: `
      <p class="lede">Um <b>ácido forte</b> se ioniza completamente na água. Não sobra nenhuma molécula do ácido, apenas íons:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>Assim, [${H3O}] é simplesmente a concentração do ácido. O frasco da esquerda é de HCl ${M.ION.c.toFixed(2)} M: todas as ${M.ION.n} unidades de fórmula viraram ${H3O} e Cl<sup>−</sup>, e seu pH é −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}.</p>
      <p>Os ácidos fortes a conhecer: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub> e H<sub>2</sub>SO<sub>4</sub> (o primeiro próton). As bases fortes: os hidróxidos do grupo 1 (LiOH, NaOH, KOH …) e de Ca, Sr e Ba. Eles se dissociam completamente, e cada Ba(OH)<sub>2</sub> libera dois OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>solução</th><th>[${H3O}] ou [${OH}]</th><th>pH</th></tr>
        <tr><td>HNO<sub>3</sub> ${M.EX2.hno3.toFixed(3)} M</td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>Ba(OH)<sub>2</sub> ${M.EX2.baoh2.toFixed(4)} M</td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>Para uma base, ache primeiro [${OH}], depois o pOH, depois pH = 14.00 − pOH.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "Ácido forte ao lado de ácido fraco",
  },
  {
    kicker: '8.3', title: "Ácidos e bases fracos", sub: "ionizados um pouco, em equilíbrio",
    body: `
      <p class="lede">Um <b>ácido fraco</b> se ioniza só em parte. A maioria de suas moléculas permanece inteira, e a ionização é um equilíbrio com uma <b>constante de dissociação ácida</b> <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>Exemplo.</b> O frasco da direita é de ácido acético ${M.ION.c.toFixed(2)} M. Seja <i>x</i> = [${H3O}] = [${AC}]. Como <i>K</i><sub>a</sub> é pequena, <i>x</i> é pequeno comparado a ${M.ION.c.toFixed(2)}, e</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>Verifique a aproximação: <i>x</i> é ${f(100 * M.APPROX_X / M.ION.c, 1)}% de ${M.ION.c.toFixed(2)}, menos de 5%, então desprezá-lo foi seguro (a solução exata dá pH ${f(M.WEAK_PH)}). A <b>porcentagem de ionização</b>, 100<i>x</i>/[HA]<sub>0</sub>, é ${f(M.WEAK_PCT, 1)}%. A mesma concentração do HCl, mas com pH ${f(M.p(M.APPROX_X))}, não ${f(M.STRONG_PH)}. No frasco, no máximo uma das ${M.ION.n} moléculas está separada em cada instante; na média do tempo, ${f(M.WEAK_PCT, 1)}%.</p>
      <p>Dilua o ácido dez vezes, para ${M.DILUTE.c.toFixed(3)} M, e a porcentagem de ionização sobe para ${f(M.DILUTE_PCT, 1)}%, embora [${H3O}] diminua.</p>
      <p>Uma <b>base fraca</b> retira prótons da água, com uma <b>constante de dissociação básica</b> <i>K</i><sub>b</sub>. Para NH<sub>3</sub> ${M.NH3.c.toFixed(2)} M, <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>Para um ácido e sua base conjugada, <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: a <i>K</i><sub>b</sub> do acetato é ${sci(M.KB_AC)}. Quanto mais forte o ácido, mais fraca sua base conjugada.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "Ácido forte ao lado de ácido fraco",
  },
  {
    kicker: '8.4', title: "Reações ácido-base", sub: "o próton muda de mãos",
    body: `
      <p class="lede">Em uma reação de <b>Brønsted–Lowry</b>, o ácido doa um próton e a base o recebe. Na figura, o hidróxido retira o próton do ácido acético:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>O que sobra do ácido, ${AC}, é sua <b>base conjugada</b>; a base se torna seu <b>ácido conjugado</b>, H<sub>2</sub>O. Um par conjugado difere por um H<sup>+</sup>. A nuvem azul é a carga negativa: ela começa no hidróxido e termina compartilhada pelos dois átomos de O do acetato. A água pode agir como ácido ou como base: ela é <b>anfotérica</b>.</p>
      <p>Uma reação de um ácido com uma base forte, ou de uma base com um ácido forte, vai praticamente até o fim. Por isso, faça primeiro a estequiometria, depois qualquer equilíbrio. No ponto em que os mols se igualam:</p>
      <table class="data">
        <tr><th>mistura</th><th>equação iônica líquida</th><th>solução</th></tr>
        <tr><td>ácido forte + base forte</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>neutra, pH 7</td></tr>
        <tr><td>ácido fraco + base forte</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>básica: A<sup>−</sup> é uma base fraca</td></tr>
        <tr><td>ácido forte + base fraca</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>ácida: BH<sup>+</sup> é um ácido fraco</td></tr>
      </table>
      <p>Ácidos e bases fracos são escritos como moléculas, os fortes como íons, e íons espectadores como Na<sup>+</sup> ficam de fora.</p>
      <p><b>Parcialmente neutralizado.</b> Misture ${M.MIX4.va.toFixed(1)} mL de ${HA} ${M.MIX4.ca.toFixed(2)} M com ${M.MIX4.vb.toFixed(1)} mL de NaOH ${M.MIX4.cb.toFixed(2)} M: ${(M.mix4.na * 1000).toFixed(1)} mmol de ácido, ${(M.mix4.nb * 1000).toFixed(1)} mmol de OH<sup>−</sup>. A base acaba, restando ${(M.mix4.HA * 1000).toFixed(1)} mmol de ${HA} e ${(M.mix4.A * 1000).toFixed(1)} mmol de ${AC}: um ácido fraco com sua base conjugada, um <b>tampão</b> (8.8), com pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}.</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "Um próton muda de mãos",
  },
  {
    kicker: '8.5', title: "Titulações", sub: "lendo a curva",
    body: `
      <p class="lede">Em uma <b>titulação</b>, uma base de concentração conhecida é adicionada a um ácido até reagir com todo ele: o <b>ponto de equivalência</b>, em que mol de base adicionada = mol de ácido inicial.</p>
      <p>Aqui, ${T.Va.toFixed(1)} mL de ${HA} ${T.Ca.toFixed(3)} M são titulados com NaOH ${T.Cb.toFixed(3)} M. O ponto de equivalência está em</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>NaOH adicionado</th><th>no frasco</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>só o ácido fraco</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, meia-equivalência</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, equivalência</td><td>só ${AC} ${M.EQ_A.toFixed(4)} M</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>excesso de OH<sup>−</sup>, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>Antes da equivalência, o frasco contém o ácido e sua base conjugada, um tampão, então o pH sobe devagar. na metade do caminho, metade do ácido foi convertida e [HA] = [A<sup>−</sup>], logo pH = p<i>K</i><sub>a</sub> (azul): daqui se lê o p<i>K</i><sub>a</sub> em uma curva. Na equivalência só resta acetato, uma base fraca: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, então o pH é ${f(M.PH_EQ)}, acima de 7. A fenolftaleína no frasco fica rosa (vermelha aqui) acima de pH ${T.ind}, bem no salto íngreme.</p>
      <p>Um ácido forte titulado com uma base forte atinge a equivalência em pH 7; uma base fraca titulada com um ácido forte, abaixo de 7. Um ácido diprótico como H<sub>2</sub>SO<sub>3</sub> mostra dois pontos de equivalência, e o segundo precisa de tanta base quanto o primeiro.</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "Um ácido fraco titulado com NaOH",
  },
  {
    kicker: '8.6', title: "Estrutura e força dos ácidos", sub: "por que alguns prótons saem com mais facilidade",
    body: `
      <p class="lede">A facilidade com que um ácido perde o próton depende de quão firmemente o H está preso e de quão estável é a base conjugada depois que ele sai.</p>
      <p><b>Ácidos H–X.</b> Descendo no grupo 17, o átomo de halogênio fica maior, a ligação H–X fica mais longa e mais fraca, e o ácido fica mais forte. Aqui a força da ligação pesa mais que a polaridade: o F é o mais eletronegativo, mas o HF é o único ácido fraco.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>entalpia de ligação H–X (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>em água</th>${M.HX.map(([, , k]) => `<td>${k ? `fraco, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>Oxoácidos</b>, em que o H está ligado a um O. Um átomo central mais eletronegativo puxa densidade eletrônica da ligação O–H e estabiliza a carga negativa que fica:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>eletronegatividade de X</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>Mais átomos de O no átomo central têm o mesmo efeito, de forma mais intensa. Na figura, cada ácido perde o próton (vermelho), e as nuvens azuis mostram onde fica a carga negativa da base conjugada: em um O no ClO<sup>−</sup>, compartilhada por dois no ClO<sub>2</sub><sup>−</sup> e por três no ClO<sub>3</sub><sup>−</sup>. Uma carga distribuída por ressonância é mais estável; assim, o HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) é fraco, o HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) é bem mais forte, e o HClO<sub>3</sub> e o HClO<sub>4</sub> são fortes.</p>
      <p><b>Ácidos carboxílicos.</b> O ácido acético (p<i>K</i><sub>a</sub> ${PKA}) é um ácido muito mais forte que o etanol (p<i>K</i><sub>a</sub> cerca de 16), embora ambos percam um H de uma ligação O–H: a carga do acetato é compartilhada por dois átomos de O por ressonância, enquanto a do etóxido fica em um só.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂ e HClO₃ perdem um próton",
  },
  {
    kicker: '8.7', title: "pH e pKa", sub: "qual forma predomina",
    body: `
      <p class="lede">Compare o pH de uma solução com o p<i>K</i><sub>a</sub> de um ácido presente nela e você saberá qual forma do ácido predomina.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: predomina a forma protonada</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: predomina a forma desprotonada</td></tr>
      </table>
      <p>Cada unidade de pH de distância do p<i>K</i><sub>a</sub> é mais um fator de 10 em [A<sup>−</sup>]/[HA]. Para o ácido acético (p<i>K</i><sub>a</sub> ${PKA}) em pH ${f(M.PKA - 1)}, a forma ácida é ${f(100 * M.fracHA(M.PKA - 1), 0)}%; em pH ${f(M.PKA + 1)}, ${f(100 * M.fracHA(M.PKA + 1), 0)}%.</p>
      <p>Na figura, a linha vermelha varre o pH. A curva preta é a fração de ácido acético ainda protonada, a azul é a fração como acetato; elas se cruzam no p<i>K</i><sub>a</sub>. A bandeja com vinte moléculas faz a contagem.</p>
      <p><b>Indicadores.</b> Um indicador ácido-base é um ácido fraco, HIn, cujas duas formas têm cores diferentes. Ele muda de cor em cerca de p<i>K</i><sub>a</sub> ± 1 do indicador. Em uma titulação, escolha aquele cuja faixa contém o pH de equivalência:</p>
      <table class="data">
        <tr><th>indicador</th><th>muda de cor em pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>O ácido acético titulado com NaOH (equivalência em pH ${f(M.PH_EQ)}) precisa de fenolftaleína; o vermelho de metila mudaria de cor bem antes do ponto de equivalência.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "Ácido acético e acetato em função do pH",
  },
  {
    kicker: '8.8', title: "Soluções-tampão", sub: "mantendo o pH estável",
    body: `
      <p class="lede">Uma <b>solução-tampão</b> contém um ácido fraco e sua base conjugada, ambos em grande quantidade. Se você adiciona um pouco de ácido ou base forte, o pH quase não se move.</p>
      <p>Cada parceiro cuida de um tipo de intruso, transformando um ácido ou base forte em um fraco:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>O frasco tem ${M.BUF.V.toFixed(2)} L com ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol de cada um; cada molécula desenhada representa ${M.BUF.mol.toFixed(3)} mol, e cada nuvem azul marca um acetato. Três H<sub>3</sub>O<sup>+</sup> caem e são consumidos; depois, três OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>adicionar a 1.00 L</th><th>tampão</th><th>água pura</th></tr>
        <tr><td>nada</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol de HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol de NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>Com o HCl, o acetato cai para ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol e o ácido acético sobe para ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol. O ácido adicionado agora é ácido fraco, que quase não se ioniza, e a razão entre os parceiros mal mudou, então o pH cai apenas ${f(M.PKA - M.BUF_ACID)}. Na água, o mesmo ácido reduz o pH em cinco unidades.</p>
      <p>Um ácido forte com seu sal, como o HCl com NaCl, não é um tampão: o Cl<sup>−</sup> é uma base fraca demais para consumir o H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "Um tampão neutraliza ácido e base",
  },
  {
    kicker: '8.9', title: "A equação de Henderson–Hasselbalch", sub: "pH a partir de uma razão",
    body: `
      <p class="lede">Tome −log de ambos os lados da expressão de <i>K</i><sub>a</sub> e isole o pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>O pH de um tampão é definido pela <i>razão</i> entre seus parceiros. Quantidades iguais dão pH = p<i>K</i><sub>a</sub>; dez vezes mais base que ácido, p<i>K</i><sub>a</sub> + 1; um décimo, p<i>K</i><sub>a</sub> − 1. Na figura, a razão varia e o ponto desliza para cima e para baixo em uma reta de inclinação 1 que passa pelo p<i>K</i><sub>a</sub>.</p>
      <p>Use as quantidades depois de qualquer reação com ácido ou base forte adicionados. Os dois parceiros dividem o mesmo volume, então uma razão de mols funciona tão bem quanto uma razão de concentrações molares.</p>
      <p><b>Exemplo.</b> ${EX9A()} </p>
      <p><b>Preparando um tampão.</b> Para pH ${M.EX9.target.toFixed(2)} a partir de ácido acético e acetato de sódio:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>Escolha um ácido cujo p<i>K</i><sub>a</sub> esteja a cerca de 1 do pH desejado. Diluir um tampão com água mantém a razão e, portanto, o pH.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH em função da razão entre os pares",
  },
  {
    kicker: '8.10', title: "Capacidade tamponante", sub: "quanto um tampão consegue absorver",
    body: `
      <p class="lede">A <b>capacidade tamponante</b> é a quantidade de ácido ou base forte que um tampão suporta antes que seu pH mude bruscamente. Ela cresce com as quantidades dos dois parceiros.</p>
      <p>Os dois tampões da figura têm o mesmo pH, ${PKA}, pois cada um tem quantidades iguais de ${HA} e ${AC}. Um tem ${M.CAP.lo.toFixed(3)} M de cada parceiro, o outro ${M.CAP.hi.toFixed(2)} M. O HCl é adicionado aos dois. Cada H<sub>3</sub>O<sup>+</sup> consome um acetato; quando o acetato acaba, o ácido seguinte não tem com o que reagir e o pH cai rápido. O tampão diluído se esgota em ${M.CAP.lo.toFixed(3)} mol por litro, o concentrado em ${M.CAP.hi.toFixed(2)}.</p>
      <table class="data">
        <tr><th>após ${M.CAP.ex.toFixed(3)} mol de HCl por litro</th><th>pH</th></tr>
        <tr><td>tampão de ${M.CAP.lo.toFixed(3)} M</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>tampão de ${M.CAP.hi.toFixed(2)} M</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>água pura</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>A razão também importa. A capacidade de um tampão para ácido é sua quantidade de A<sup>−</sup>; sua capacidade para base é sua quantidade de HA. Com quantidades iguais, ele resiste igualmente a ambos; com mais A<sup>−</sup> que HA, suporta mais ácido que base.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "Dois tampões, o mesmo pH, concentrações dez vezes diferentes",
  },
  {
    kicker: '8.11', title: "pH e solubilidade", sub: "o ácido dissolve sais de bases fracas",
    body: `
      <p class="lede">Um sal cujo ânion é uma base fraca se dissolve melhor à medida que o pH diminui.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>O F<sup>−</sup> é a base conjugada de um ácido fraco, o HF. Em meio ácido, o H<sub>3</sub>O<sup>+</sup> retira o F<sup>−</sup> da solução na forma de HF. Isso reduz [F<sup>−</sup>], então <i>Q</i> fica abaixo de <i>K</i><sub>ps</sub> e mais sólido se dissolve (Le Châtelier). Na figura, o cristal em água neutra perde um íon de vez em quando e o recupera; em meio ácido, cada F<sup>−</sup> que sai é capturado como HF e o cristal se dissolve.</p>
      <table class="data">
        <tr><th>mais solúveis em ácido</th><td>sais de ânions básicos: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>não afetados pelo pH</th><td>sais das bases conjugadas de ácidos fortes: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>O mesmo raciocínio vale no sentido oposto: aumentar o pH adiciona OH<sup>−</sup>, um íon comum, e torna o Mg(OH)<sub>2</sub> menos solúvel. O que importa aqui é o sentido da mudança; não é preciso calcular a solubilidade em um dado pH.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ em água neutra e em ácido",
  },
];
function EX9A() {
  return `Um tampão tem ${M.EX9.A.toFixed(2)} M de CH<sub>3</sub>COONa e ${M.EX9.HA.toFixed(2)} M de ${HA}: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `Uma bureta libera um volume medido de titulante. Ela contém NaOH ${T.Cb.toFixed(3)} M; o volume adicionado é lido na escala.`, facts: s => [["NaOH adicionado", `${M.titrV(s).toFixed(1)} mL`], ["mol de OH⁻ adicionado", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL de ácido acético ${T.Ca.toFixed(3)} M (${(T.Ca * T.Va).toFixed(2)} mmol) com uma gota de fenolftaleína, que fica rosa acima de pH ${T.ind}.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["CH₃COOH restante", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["CH₃COO⁻ formado", `${Math.min(nA, nB).toFixed(2)} mmol`], ["excesso de OH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "A curva de titulação: subida lenta na região do tampão, um salto abrupto no ponto de equivalência e depois a subida lenta do excesso de base.", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "No meio do caminho até a equivalência, metade do ácido virou acetato: [HA] = [A⁻], então pH = pKa. É assim que se lê o pKa em uma curva.", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "Na equivalência, todo o ácido reagiu. Resta apenas o acetato, uma base fraca, então o pH fica acima de 7.", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "Água líquida. A 25 °C, apenas cerca de duas moléculas em um bilhão estão ionizadas a cada instante.", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "Autoionização: uma molécula de água dá um próton (vermelho) a outra, formando H₃O⁺ e OH⁻. A reação inversa, a neutralização, ocorre com a mesma frequência no equilíbrio.", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "pH e pOH a 25 °C: qualquer que seja a solução, pH + pOH = 14.00, porque [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴.", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "Um ácido forte está completamente ionizado: o frasco contém H₃O⁺ e Cl⁻, e nenhuma molécula de HCl.", facts: () => [["[HCl] formal", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "Um ácido fraco se ioniza só um pouco; as moléculas se separam e se recombinam, um equilíbrio. A nuvem azul marca um íon acetato enquanto ele existe.", facts: s => [["ionizado agora", `${M.ionizedNow(s)} of ${M.ION.n}`], ["em média", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "O ácido acético, CH₃COOH, doa o H da ligação O–H ao hidróxido e se torna acetato, CH₃COO⁻, sua base conjugada. A carga é compartilhada pelos dois átomos de O.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "O hidróxido, uma base forte, recebe o próton e se torna água, seu ácido conjugado.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "O próton, H⁺. Ele passa do ácido para a base; nada mais numa reação de Brønsted–Lowry muda de parceiro.", facts: () => [['acid', "doa H⁺"], ['base', "recebe H⁺"]] },
  hocl: { text: "Ácido hipocloroso. Depois que o H sai, a carga negativa do ClO⁻ fica em um O: um ácido fraco.", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["átomos de O no Cl", '1']] },
  hclo2: { text: "Ácido cloroso. A carga do ClO₂⁻ é compartilhada por dois átomos de O por ressonância: um ácido bem mais forte.", facts: () => [["Ka", '1.1 × 10⁻²'], ["átomos de O no Cl", '2']] },
  hclo3: { text: "Ácido clórico. A carga do ClO₃⁻ se distribui por três átomos de O: um ácido forte.", facts: () => [["Ka", "grande (forte)"], ["átomos de O no Cl", '3']] },
  fractions: { text: "A fração de ácido acético em cada forma em função do pH. São iguais onde pH = pKa.", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "Vinte moléculas de ácido acético no pH varrido: quantas ainda têm seu próton.", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))} de 20`]]; } },
  buffer: { text: "Um tampão ácido acético–acetato. O acetato (nuvens azuis) captura o H₃O⁺ adicionado; o ácido acético doa um próton ao OH⁻ adicionado.", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "Ácido forte e depois base forte, 0.010 mol de cada vez. Cada um é convertido em água e um parceiro fraco do tampão.", facts: s => [["prótons captados, líquido", `${M.bufNet(s)}`]] },
  gauge: { text: "O pH do tampão (vermelho) ao lado do pH da água pura com as mesmas adições (cinza).", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): uma reta de inclinação 1 passando por pKa.", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["log da razão", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "As concentrações de ácido acético (cinza) e acetato (azul), que sempre somam 0.20 M.", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "Um tampão com 0.050 M de cada parceiro. Ele se mantém perto de pH 4.74 até que seus 0.050 mol de acetato por litro se esgotem.", facts: s => { const x = M.capX(s); return [["HCl adicionado", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "Um tampão com 0.50 M de cada parceiro: o mesmo pH, dez vezes a capacidade.", facts: s => { const x = M.capX(s); return [["HCl adicionado", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "O acetato que resta em cada tampão. A capacidade para ácido é essa quantidade: quando chega a zero, o tampão está esgotado.", facts: s => { const x = M.capX(s); return [["tampão 0.050 M", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["tampão 0.50 M", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "CaF₂ em água neutra: alguns íons saem do cristal e voltam. Dissolução e precipitação se equilibram, com pouco dissolvido.", facts: () => [['pH', '7']] },
  acid: { text: "CaF₂ em ácido: cada F⁻ que sai encontra H₃O⁺ e vira HF, então não pode voltar, e o cristal continua se dissolvendo.", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};

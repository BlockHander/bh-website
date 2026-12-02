// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = "H<sub>2</sub>O", CO2 = "CO<sub>2</sub>", CH4 = "CH<sub>4</sub>", O2 = "O<sub>2</sub>", H2 = "H<sub>2</sub>";
const kJr = "kJ/mol<sub>rxn</sub>";

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Termoquímica", sub: "o calor de uma reação",
    body: `
      <p class="lede">Toda reação química e toda mudança de estado movem energia entre as substâncias que se transformam e tudo ao redor. A termoquímica mede essa energia na forma de calor.</p>
      <p>No copo, um ácido e uma base reagem. A energia liberada pela reação vai para a água, e o termômetro sobe ${f(M.CAL_DT)} °C. A partir dessa elevação, da massa da água e de quanto calor a água precisa por grau, calcula-se o calor da reação.</p>
      <p>Este capítulo acompanha a energia como calor: para onde ele flui, como é medido, o que ele faz durante a fusão e a ebulição, e como o calor de uma reação vem das ligações, de tabelas de entalpias de formação e da soma de reações.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "Uma reação aquece a água",
  },
  {
    kicker: '6.1', title: "Processos endotérmicos e exotérmicos", sub: "para onde o calor flui",
    body: `
      <p class="lede">O <b>sistema</b> é o conjunto de substâncias estudado: o sal e a água em que ele se dissolve, por exemplo. A <b>vizinhança</b> é todo o resto. A energia que o sistema ganha, a vizinhança perde, e vice-versa.</p>
      <p>Um processo é <b>endotérmico</b> quando o sistema absorve calor da vizinhança e <b>exotérmico</b> quando libera calor para ela. O termômetro mede a vizinhança: a temperatura cai em um processo endotérmico e sobe em um exotérmico.</p>
      <p>Romper ligações ou afastar partículas contra suas atrações sempre exige energia. Formar ligações ou atrações sempre libera energia. Um processo é exotérmico quando o que ele forma libera mais do que custa o que ele rompe.</p>
      <p>Isso vale tanto para mudanças físicas quanto para reações. Fusão e ebulição são endotérmicas; solidificação e condensação são exotérmicas. A dissolução pode ir para qualquer lado: NH<sub>4</sub>NO<sub>3</sub> absorve ${f(S.cold.dH)} kJ por mol dissolvido, e CaCl<sub>2</sub> libera ${f(-S.hot.dH)} kJ por mol.</p>
      <p><b>Exemplo.</b> ${f(M.PACK.salt)} g de ${S.cold.html} (${S.cold.M} g/mol) se dissolvem em ${f(M.PACK.water)} g de água a ${f(M.PACK.T0)} °C. Ele absorve calor (<i>q</i> > 0), que sai dos ${f(M.PACK.salt + M.PACK.water)} g de solução, então o ΔT da solução é negativo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>A bolsa fria cai para ${f(M.PACK.T0 + M.packDT('cold'))} °C. A mesma massa de ${S.hot.html} aquece a água em ${f(M.packDT('hot'))} °C, até ${f(M.PACK.T0 + M.packDT('hot'))} °C.</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "Calor que entra, calor que sai",
  },
  {
    kicker: '6.2', title: "Diagramas de energia", sub: "reagentes, produtos e a subida entre eles",
    body: `
      <p class="lede">Um diagrama de energia mostra a entalpia <i>H</i> de um sistema em reação em função do progresso da reação. Os reagentes ficam à esquerda e os produtos à direita.</p>
      <p>A diferença de altura entre eles é a <b>entalpia de reação</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>Em uma reação exotérmica, os produtos ficam mais baixos, então Δ<i>H</i> < 0; a energia que falta saiu como calor. A queima do metano, ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l), tem Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}.</p>
      <p>Em uma reação endotérmica, os produtos ficam mais altos, então Δ<i>H</i> > 0. N<sub>2</sub> + ${O2} → 2 NO tem Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}.</p>
      <p>Entre os dois níveis há uma barreira. Sua altura acima dos reagentes é a <b>energia de ativação</b>, <i>E</i><sub>a</sub>: a energia de que as partículas em colisão precisam para se rearranjar. Ela determina a rapidez da reação, não quanto calor é liberado. Δ<i>H</i> depende apenas de onde o sistema começa e termina.</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "Exotérmico e endotérmico",
  },
  {
    kicker: '6.3', title: "Transferência de calor e equilíbrio térmico", sub: "do quente para o frio, até as temperaturas se igualarem",
    body: `
      <p class="lede">A temperatura mede a energia cinética média das partículas de uma substância. Quando um corpo quente toca um frio, suas partículas colidem na fronteira e, em média, as mais rápidas perdem energia para as mais lentas.</p>
      <p>Essa transferência de energia devido a uma diferença de temperatura é o <b>calor</b>. Ele sempre flui da temperatura mais alta para a mais baixa e para quando as duas se igualam: o <b>equilíbrio térmico</b>.</p>
      <p>Se nenhum calor escapa, todo joule que o corpo quente perde, o frio ganha:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>Exemplo.</b> ${f(EQ.mCu)} g de cobre (<i>c</i> = ${M.C_CU} J/g °C) a ${f(EQ.TCu)} °C são jogados em ${f(EQ.mW)} g de água a ${f(EQ.TW)} °C. Iguale o calor perdido ao calor ganho e resolva para a temperatura final:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>O cobre esfria ${f(EQ.TCu - M.T_FINAL)} °C; a água esquenta só ${f(M.T_FINAL - EQ.TW)} °C. Os dois participaram dos mesmos ${(M.Q_EQ / 1000).toFixed(2)} kJ de calor, mas a água precisa de muito mais energia por grau.</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Cobre e água chegam à mesma temperatura",
  },
  {
    kicker: '6.4', title: "Capacidade térmica e calorimetria", sub: "q = mcΔT",
    body: `
      <p class="lede">O calor necessário para aquecer uma amostra é proporcional à sua massa e à elevação de temperatura:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> é o <b>calor específico</b>, o calor para aquecer 1 g em 1 °C. A <b>capacidade térmica</b> <i>C</i> = <i>mc</i> é o calor para aquecer o objeto inteiro em 1 °C. Um <i>q</i> positivo significa que a amostra ganhou calor.</p>
      <table class="data">
        <tr><th>substância</th><td>água</td><td>alumínio</td><td>ferro</td><td>cobre</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p>Um <b>calorímetro</b> realiza um processo dentro de uma massa conhecida de água e mede quanto a temperatura da água varia. Em um calorímetro de copo de café, os copos retêm o calor, então o calor liberado pela reação é o calor que a solução ganha: <i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>.</p>
      <p><b>Exemplo.</b> ${f(CAL.V)} mL de HCl ${CAL.M.toFixed(2)} M e ${f(CAL.V)} mL de NaOH ${CAL.M.toFixed(2)} M, ambos a ${f(CAL.Ti)} °C, são misturados. A temperatura sobe para ${f(CAL.Tf)} °C. Considere a solução como ${f(M.CAL_MASS)} g de água:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>O sinal é negativo porque a reação liberou o calor que a água ganhou. O calor perdido pelo copo ou para o ar faz o Δ<i>T</i> medido ser pequeno demais e, assim, o módulo de Δ<i>H</i> também.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "Um calorímetro de copo de café",
  },
  {
    kicker: '6.5', title: "Energia das mudanças de fase", sub: "patamares na curva de aquecimento",
    body: `
      <p class="lede">Aqueça ${f(M.HEAT.m)} g de gelo a uma taxa constante, de ${f(M.HEAT.T0)} °C até vapor a ${f(M.HEAT.T1)} °C. A temperatura sobe, para enquanto o gelo derrete, sobe de novo e para outra vez enquanto a água ferve.</p>
      <p>Nos trechos inclinados, o calor acelera as partículas: <i>q</i> = <i>mc</i>Δ<i>T</i>, e cada fase tem o seu próprio <i>c</i>. Nos trechos planos, o calor serve para separar as partículas contra as forças de atração, e não para aumentar a energia cinética, então a temperatura se mantém. Aí <i>q</i> = <i>n</i>Δ<i>H</i>, com a <b>entalpia de fusão</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol e a <b>entalpia de vaporização</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol.</p>
      <table class="data">
        <tr><th>etapa</th><th>como</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>gelo</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>água</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>vapor</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>total</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>Aqui <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol. A ebulição é de longe a etapa que mais consome calor: a fusão apenas afrouxa as atrações, enquanto a ebulição separa completamente as moléculas.</p>
      <p>No sentido inverso, cada etapa libera o mesmo calor: condensação e solidificação são exotérmicas, com Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> e −Δ<i>H</i><sub>fus</sub>.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "A curva de aquecimento da água",
  },
  {
    kicker: '6.6', title: "Entalpia de reação", sub: "O ΔH vale para a equação como está escrita",
    body: `
      <p class="lede">À pressão constante, o calor que uma reação absorve ou libera é a sua <b>variação de entalpia</b>, Δ<i>H</i>. Ela é dada por mol de reação: uma vez a equação balanceada como está escrita, com seus coeficientes em mols.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>Isso significa ${f(-M.DH_H2)} kJ liberados para cada 2 mol de ${H2} e 1 mol de ${O2} consumidos, ou 2 mol de água formados. Mude a equação e o Δ<i>H</i> muda junto:</p>
      <table class="data">
        <tr><th>equação</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>Divida os coeficientes pela metade e o Δ<i>H</i> também cai pela metade; inverta a reação e o Δ<i>H</i> troca de sinal.</p>
      <p><b>Exemplo.</b> Quanto calor a queima de ${f(M.BURN.g)} g de ${H2} libera?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Cerca de ${f(-M.BURN_Q, 0)} kJ saem como calor. Na figura, cada evento é um mol de reação, e cada um acrescenta ${f(-M.DH_H2)} kJ ao calor liberado.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "A cada mol de reação, o mesmo calor",
  },
  {
    kicker: '6.7', title: "Entalpias de ligação", sub: "energia absorvida para romper, energia liberada para formar",
    body: `
      <p class="lede">Uma reação pode ser imaginada em duas etapas: romper todas as ligações dos reagentes e depois formar todas as ligações dos produtos. Romper ligações custa energia; formá-las libera energia.</p>
      <p>A <b>entalpia de ligação</b> é a energia necessária para romper um mol de uma ligação na fase gasosa. As tabelas trazem médias sobre muitas moléculas:</p>
      <table class="data">
        <tr><th>ligação</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>Exemplo.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). Desenhe as estruturas e conte as ligações: 4 C–H e 2 O=O são rompidas; 2 C=O e 4 O–H são formadas. Em kJ por mol de reação:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>As ligações formadas são mais fortes que as rompidas, então a reação é exotérmica. O valor medido é ${f(M.DH_COMB_G)} kJ: a estimativa fica próxima, mas não exata, porque cada valor da tabela é uma média e não a ligação nesta molécula.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "Ligações rompidas, ligações formadas",
  },
  {
    kicker: '6.8', title: "Entalpia de formação", sub: "cada composto medido a partir de seus elementos",
    body: `
      <p class="lede">A <b>entalpia padrão de formação</b>, Δ<i>H</i>°<sub>f</sub>, é a variação de entalpia quando um mol de um composto se forma a partir de seus elementos em seus estados padrão (1 atm, geralmente 25 °C).</p>
      <p>Para um elemento em seu estado padrão, como ${O2}(g), ${H2}(g) ou C(s, grafite), Δ<i>H</i>°<sub>f</sub> = 0. A formação é definida a partir dos elementos, então os elementos são o zero.</p>
      <table class="data">
        <tr><th>substância</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>Qualquer reação pode ser feita, no papel, desfazendo os reagentes em elementos e depois formando os produtos. Isso dá</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>Exemplo.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>Multiplique cada Δ<i>H</i>°<sub>f</sub> pelo seu coeficiente e atente ao estado físico: com a água gasosa, o resultado é ${f(M.DH_COMB_G)} kJ.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "Pelos elementos",
  },
  {
    kicker: '6.9', title: "Lei de Hess", sub: "some as etapas, some seus ΔH",
    body: `
      <p class="lede">A entalpia é uma <b>função de estado</b>: Δ<i>H</i> depende apenas de onde o processo começa e termina, não do caminho. Assim, se uma reação é a soma de várias etapas, seu Δ<i>H</i> é a soma dos delas. Essa é a <b>lei de Hess</b>.</p>
      <p>O carbono pode queimar direto até ${CO2}, ou primeiro até CO e depois até ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>Para fazer equações dadas somarem uma equação-alvo: <b>inverta</b> uma e troque o sinal de seu Δ<i>H</i>; <b>multiplique</b> uma por um fator e multiplique seu Δ<i>H</i> pelo mesmo fator; depois some, cancelando o que aparece dos dois lados.</p>
      <p><b>Exemplo.</b> Encontre Δ<i>H</i> para 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) a partir de três combustões:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>como está</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>invertida</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>O ${CO2}, a água e o ⁵⁄₂ ${O2} se cancelam, restando o alvo. A resposta é positiva: o acetileno fica ${f(M.ACET_DH)} kJ acima de seus elementos.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "Dois caminhos, um só ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g de NH₄NO₃ se dissolvendo em ${M.PACK.water.toFixed(1)} g de água. A dissolução absorve calor, então a água ao redor esfria: endotérmica.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH de dissolução", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g de CaCl₂ se dissolvendo em ${M.PACK.water.toFixed(1)} g de água. Seus íons atraem a água com força; formar essas atrações libera mais energia do que custa romper o cristal, então a água esquenta: exotérmica.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["ΔH de dissolução", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "Calor fluindo da vizinhança para o sistema. Ele só flui enquanto o sal está se dissolvendo.", facts: s => [["calor absorvido até agora", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "Calor fluindo do sistema para a vizinhança. O termômetro mede a vizinhança, então a leitura sobe.", facts: s => [["calor liberado até agora", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "Metano em combustão. Os produtos ficam abaixo dos reagentes; a diferença sai como calor.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol de reação`]] },
  endoDiag: { text: "Nitrogênio e oxigênio formando NO, como em um motor quente. Os produtos ficam acima dos reagentes; a diferença foi absorvida como calor.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol de reação`]] },
  dHexo: { text: "ΔH = H(produtos) − H(reagentes). Apontando para baixo: negativo, exotérmica.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol de reação`]] },
  dHendo: { text: "ΔH = H(produtos) − H(reagentes). Apontando para cima: positivo, endotérmica.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol de reação`]] },
  eaExo: { text: "A energia de ativação: a altura da barreira acima dos reagentes. Ela determina a velocidade, não o ΔH.", facts: () => [] },
  eaEndo: { text: "A energia de ativação de uma reação endotérmica é pelo menos tão grande quanto o seu ΔH, pois a barreira fica acima dos produtos.", facts: () => [] },
  tgraph: { text: "As duas temperaturas em função do tempo. Elas chegam à mesma temperatura final e ficam nela: equilíbrio térmico.", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g de cobre, c = ${M.C_CU} J/g °C. Sua capacidade térmica é de apenas ${M.CCU.toFixed(1)} J/°C, então a temperatura muda com facilidade.`, facts: s => [['temperature', T1(M.tCu(s.c))], ["capacidade térmica mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g de água, c = ${M.C_WATER} J/g °C: uma capacidade térmica de ${M.CW.toFixed(0)} J/°C, mais de vinte vezes a do cobre.`, facts: s => [['temperature', T1(M.tW(s.c))], ["capacidade térmica mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "Calor: energia transferida das partículas mais rápidas do corpo quente para as mais lentas do corpo frio, em colisões na fronteira. Ele diminui conforme as temperaturas se aproximam e cessa quando elas se igualam.", facts: s => [["calor transferido até agora", `${M.eqQ(s.c).toFixed(0)} J`], ["no total", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "Dois copos de isopor encaixados e uma tampa. O isopor conduz mal o calor, então quase todo o calor da reação fica na solução. A capacidade térmica do próprio copo é considerada desprezível.", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g de solução, considerada com o calor específico da água. H₃O⁺ (vermelho) e OH⁻ (azul) se encontram e formam água, liberando calor nela.`, facts: s => [['temperature', T1(M.calT(s.c))], ["calor ganho até agora", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "O termômetro mede a solução, a vizinhança da reação. Um aumento significa que a reação é exotérmica.", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `A temperatura, constante em ${CAL.Ti.toFixed(1)} °C até as soluções serem misturadas, depois subindo rapidamente até ${CAL.Tf.toFixed(1)} °C.`, facts: s => [["T agora", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "Temperatura em função do calor fornecido. Inclinada enquanto uma fase esquenta; plana em 0 °C e 100 °C durante as mudanças de fase.", facts: s => { const q = M.heatQ(s.c); return [["calor fornecido", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "As moléculas da água: presas em uma rede vibrando, depois deslizando umas sobre as outras, depois voando livres. O calor dos trechos planos é usado para separá-las.", facts: s => { const q = M.heatQ(s.c); return [["líquido ou gás", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "Dois H₂ e um O₂ viram dois H₂O: uma vez a equação como está escrita. Cada explosão é o calor liberado.", facts: s => [["mols de reação", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `O calor liberado: ${f(-M.DH_H2)} kJ por mol de reação, então ele cresce em degraus iguais.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol de reação`]] },
  atoms: { text: "O metano e duas moléculas de oxigênio se separam em átomos, que depois se unem formando dióxido de carbono e duas moléculas de água.", facts: s => { const b = M.bondStep(s.c); return [["ligações rompidas", `${Math.min(Math.floor(b), 6)} de 6`], ["ligações formadas", `${Math.max(Math.floor(b) - 6, 0)} de 6`]]; } },
  ladder: { text: "A entalpia, passo a passo: sobe a cada entalpia de ligação quando uma ligação se rompe e desce a cada uma quando uma ligação se forma.", facts: s => [["H agora", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["topo (átomos livres)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "Onde a escada termina: ligações rompidas menos ligações formadas.", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "Carbono, hidrogênio e oxigênio em seus estados padrão. Sua entalpia de formação é zero por definição: o nível a partir do qual todo ΔH°f é medido.", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "Um mol de CH₄ e dois de O₂.", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "Um mol de CO₂ e dois de H₂O líquida.", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "Para cima: desfazer o CH₄ em seus elementos, o inverso de sua formação. Para baixo: formar CO₂ e duas H₂O a partir dos elementos.", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "A reação vai direto dos reagentes aos produtos; o ΔH é o mesmo do caminho pelos elementos.", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "Grafita e oxigênio: elementos, H = 0.", facts: () => [] },
  hessMid: { text: "Monóxido de carbono e o oxigênio que ainda vai reagir. Nem todo caminho precisa passar por aqui.", facts: () => [["ΔH°f do CO", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "Dióxido de carbono.", facts: () => [["ΔH°f do CO₂", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "Carbono queimado direto a CO₂.", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "Carbono a CO, depois CO a CO₂. As duas etapas somam a reação única: mesmo início, mesmo fim, mesmo ΔH.", facts: () => [["etapa 1", `${f(M.HESS.co)} kJ`], ["etapa 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};

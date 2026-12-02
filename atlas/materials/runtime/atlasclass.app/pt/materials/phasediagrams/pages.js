// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Diagramas de fases", sub: "a regra da alavanca, eutéticos e o aço",
    body: `
      <p class="lede">Funda cobre e níquel juntos e deixe esfriar. Por algum tempo, o recipiente contém sólido e líquido ao mesmo tempo, e eles não têm a mesma composição. Um diagrama de fases diz exatamente o que há ali.</p>
      <p>A figura resfria uma liga de cobre–níquel. Seu ponto (vermelho) desce pelo diagrama; ao entrar na região do meio, grãos de sólido aparecem no líquido (o disco à direita, uma vista ao microscópio) e crescem até o líquido acabar.</p>
      <p>Um <b>diagrama de fases</b> mapeia quais fases são estáveis em cada temperatura e composição. Dele dá para ler quais fases estão presentes, de que cada uma é feita e quanto há de cada uma. Essas três respostas decidem a microestrutura, e a microestrutura decide as propriedades. Este capítulo lê três diagramas: uma liga que se mistura por completo (cobre–níquel), uma com um eutético (chumbo–estanho, a solda) e o mais importante de todos, ferro–carbono, o diagrama do aço.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "Uma liga resfriando por um diagrama de fases",
  },
  {
    kicker: '5.1', title: "Fases e solubilidade", sub: "quanto pode se dissolver, e o que é uma fase",
    body: `
      <p class="lede">Mexa açúcar na água e, no começo, tudo se dissolve. Passado um ponto, o açúcar extra fica no fundo. Esse ponto é o <b>limite de solubilidade</b>.</p>
      <p>Um <b>componente</b> é uma substância pura de que uma liga é feita (cobre e níquel; açúcar e água). Uma <b>fase</b> é uma parte uniforme do sistema, com a mesma estrutura e composição em toda parte, separada das outras fases por uma fronteira. O xarope é uma fase; o xarope com açúcar sólido no fundo são duas.</p>
      <p>O limite de solubilidade depende da temperatura. A sacarose na água se dissolve até ${f(M.SUGAR20, 1)} wt% a 20 °C e ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt% a 100 °C (reta vermelha). A figura resfria uma mistura de 72 wt%: acima da reta ela é só xarope, e quando esfria abaixo de cerca de ${f(M.SUGAR_72, 0)} °C, o açúcar sólido se separa.</p>
      <p>Um sistema está em <b>equilíbrio</b> quando sua energia livre é a menor possível e nada muda com o tempo. Os diagramas de fases mostram o equilíbrio; o processamento real muitas vezes é rápido demais para chegar a ele, um ponto que volta com o aço em 5.9.</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "O limite de solubilidade do açúcar na água",
  },
  {
    kicker: '5.2', title: "Sistemas isomorfos", sub: "cobre e níquel se misturam em qualquer proporção",
    body: `
      <p class="lede">Cobre e níquel se dissolvem por completo um no outro, como líquidos e como sólidos. Os dois são CFC, seus átomos têm quase o mesmo tamanho e suas eletronegatividades e valências são próximas (as regras de Hume-Rothery do Capítulo 2). Um diagrama como o deles, com uma só fase sólida em toda a faixa, é <b>isomorfo</b>.</p>
      <p>A temperatura sobe pela lateral e a composição corre pela base, do cobre puro (que funde a ${C.tmCu} °C) ao níquel puro (${C.tmNi} °C). Duas linhas o dividem:</p>
      <ul><li>acima da <b>liquidus</b>, a liga é toda líquida, L;</li>
        <li>abaixo da <b>solidus</b>, ela é toda sólida α, uma solução sólida substitucional;</li>
        <li>entre elas (vermelho), sólido e líquido coexistem: α + L.</li></ul>
      <p>Um metal puro funde a uma só temperatura; uma liga funde numa faixa. A liga de ${C.c0} wt% Ni da figura começa a solidificar a cerca de ${f(M.CUNI_TL, 0)} °C, onde encontra a liquidus, e está totalmente sólida a cerca de ${f(M.CUNI_TS, 0)} °C, na solidus.</p>
      <p>Resfriado devagar, cada grão uniformiza sua composição por difusão enquanto cresce. Resfriado rápido, o centro dos grãos continua mais rico em níquel que as bordas: uma estrutura <b>zonada</b>, que pode fundir mais cedo nos contornos quando reaquecida.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "O diagrama de fases cobre–níquel",
  },
  {
    kicker: '5.3', title: "A regra da alavanca", sub: "de que cada fase é feita, e quanto há de cada uma",
    body: `
      <p class="lede">Numa região de fase única a resposta é simples: a fase tem a composição da liga. Numa região de duas fases, trace uma <b>linha de amarração</b>.</p>
      <p>Uma linha de amarração é a reta horizontal na temperatura de interesse, atravessando a região de duas fases. Onde ela encontra as fronteiras de cada lado, leia as composições das duas fases (azul). Para a liga de ${C.c0} wt% Ni a ${C.tie} °C, o líquido tem <i>C</i><sub>L</sub> = ${C.cL} wt% Ni e o sólido <i>C</i><sub>α</sub> = ${C.cA} wt% Ni.</p>
      <p>As quantidades vêm da <b>regra da alavanca</b>. Trate a linha de amarração como uma alavanca equilibrada na composição da liga <i>C</i><sub>0</sub>: a fração de cada fase é o comprimento da alavanca do lado <i>oposto</i>, dividido pelo comprimento total.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>Assim, a ${C.tie} °C a liga é ${pc(M.CUNI_W.a)} líquida e ${pc(M.CUNI_W.b)} sólida, em massa. A regra decorre da conservação de cada elemento: o níquel nas duas fases deve somar o níquel da liga.</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "Uma linha de amarração a 1250 °C",
  },
  {
    kicker: '5.4', title: "Sistemas eutéticos binários", sub: "chumbo e estanho, e a solda",
    body: `
      <p class="lede">Chumbo e estanho não se misturam por completo como sólidos. O chumbo dissolve um pouco de estanho (a fase α), o estanho um pouco de chumbo (β), e entre elas o sólido é uma mistura das duas.</p>
      <p>O diagrama chumbo–estanho tem três regiões de fase única (L, α, β) e três regiões de duas fases (α + L, β + L, α + β). As linhas <b>solvus</b> limitam quanto cada sólido pode dissolver: α retém no máximo ${P.aMax} wt% Sn, a ${P.tE} °C, e menos ao esfriar.</p>
      <p>As linhas liquidus descem dos dois pontos de fusão (chumbo ${P.tmPb} °C, estanho ${P.tmSn} °C) e se encontram no <b>ponto eutético</b> (vermelho), ${P.cE} wt% Sn e ${P.tE} °C. Um líquido com essa composição solidifica a uma só temperatura, mais baixa que a de qualquer um dos metais, nos dois sólidos de uma vez:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>Esse ponto de fusão baixo e bem definido é a razão de as soldas de chumbo–estanho serem feitas perto da composição eutética.</p>
      <p><b>Exemplo.</b> Uma liga de ${X.c0} wt% Sn a ${X.t} °C está em α + β. A linha de amarração dá <i>C</i><sub>α</sub> = ${X.cA} e <i>C</i><sub>β</sub> = ${X.cB} wt% Sn, então</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "O diagrama de fases chumbo–estanho",
  },
  {
    kicker: '5.5', title: "Microestruturas eutéticas", sub: "camadas e grãos primários",
    body: `
      <p class="lede">No eutético, o líquido vira dois sólidos de composições muito diferentes ao mesmo tempo. Os átomos de chumbo e de estanho só precisam se mover um pouco, então os dois sólidos crescem lado a lado em camadas finas alternadas: a <b>estrutura eutética</b>.</p>
      <p>Uma liga com menos estanho que o eutético (<b>hipoeutética</b>) esfria de outro modo. Acompanhe a liga de ${X.c0} wt% Sn da figura:</p>
      <ul><li>acima de cerca de ${f(M.liqA(X.c0), 0)} °C ela é toda líquida;</li>
        <li>ao cruzar a liquidus, grãos de α começam a se formar (vermelho). Conforme crescem, o líquido ao redor fica mais rico em estanho, descendo pela liquidus em direção ao eutético;</li>
        <li>logo acima de ${P.tE} °C o líquido restante tem a composição eutética, e a ${P.tE} °C ele solidifica todo em camadas de α e β.</li></ul>
      <p>O resultado é <b>α primária</b> (também chamada de α proeutética) cercada de eutético. A regra da alavanca logo acima da temperatura eutética dá as quantidades, usando ${P.aMax} e ${P.cE} wt% Sn como extremos:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>Uma liga mais rica em estanho que o eutético (<b>hipereutética</b>) faz o mesmo com β primária.</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "α primária num eutético",
  },
  {
    kicker: '5.6', title: "O sistema ferro–carbono", sub: "ferrita, austenita e cementita",
    body: `
      <p class="lede">Aço e ferro fundido são ferro com carbono. O diagrama de fases deles é o mais importante da engenharia.</p>
      <p>O ferro puro muda de estrutura cristalina ao aquecer: <b>ferrita</b> CCC (α) até ${F.a3Fe} °C, <b>austenita</b> CFC (γ) até ${F.d} °C, ferrita δ CCC de novo até o ponto de fusão, ${F.tmFe} °C. O carbono cabe nos espaços entre os átomos de ferro (intersticialmente), muito melhor na austenita CFC (até ${F.gMax} wt% C, a ${F.tEt} °C) do que na ferrita CCC (no máximo ${F.aMax} wt%, a ${F.tEd} °C).</p>
      <p>O carbono além do que o ferro consegue dissolver forma <b>cementita</b>, o carbeto de ferro Fe<sub>3</sub>C, com ${F.cFe3C} wt% C: muito dura e frágil. O diagrama vai do ferro puro ao Fe<sub>3</sub>C e tem dois pontos invariantes:</p>
      <ul><li>um <b>eutético</b> a ${F.cEt} wt% C e ${F.tEt} °C: L → γ + Fe<sub>3</sub>C;</li>
        <li>um <b>eutetoide</b> (vermelho) a ${F.cEd} wt% C e ${F.tEd} °C: γ → α + Fe<sub>3</sub>C. Aqui um <i>sólido</i> se transforma em outros dois sólidos.</li></ul>
      <p>As ligas de ferro com até ${F.gMax} wt% C são <b>aços</b> (a maioria tem menos de 1 wt%); de ${F.gMax} a ${F.cFe3C} wt% C são <b>ferros fundidos</b>.</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "O diagrama de fases ferro–carbeto de ferro",
  },
  {
    kicker: '5.7', title: "Perlita", sub: "a reação eutetoide no aço",
    body: `
      <p class="lede">Resfrie um aço com exatamente ${F.cEd} wt% C através de ${F.tEd} °C e sua austenita se transforma em duas fases ao mesmo tempo, em placas.</p>
      <p>A austenita com ${F.cEd} wt% C se torna ferrita com quase nenhum carbono (${F.aMax} wt%) e cementita com ${F.cFe3C} wt%. O carbono precisa se redistribuir, e o faz com saltos curtos na frente de crescimento: placas alternadas de ferrita (papel) e cementita (vermelho) crescem juntas dentro da austenita. A estrutura em camadas é a <b>perlita</b>; ao microscópio ela cintila como madrepérola.</p>
      <p>A regra da alavanca através do eutetoide dá a sua composição:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>Cerca de ${pc(1 - M.PEARL_C)} de ferrita, então as placas de ferrita são cerca de oito vezes mais espessas que as de cementita. A perlita combina a ferrita dúctil com a cementita dura: mais resistente que a ferrita, mais dúctil que a cementita. Resfriada devagar, forma placas grossas (perlita grossa); mais rápido, placas finas (perlita fina), que é mais resistente e mais dura.</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "Perlita crescendo dentro da austenita",
  },
  {
    kicker: '5.8', title: "Aços hipoeutetoides e hipereutetoides", sub: "ferrita ou cementita proeutetoide, depois perlita",
    body: `
      <p class="lede">A maioria dos aços tem menos carbono que o eutetoide. Eles formam primeiro um pouco de ferrita e depois perlita.</p>
      <p>Acompanhe o aço de ${M.FEC_C0} wt% C da figura. Todo austenita acima de cerca de ${f(M.a3At(M.FEC_C0), 0)} °C, ele entra em α + γ: grãos de ferrita se formam nos contornos de grão da austenita (vermelho), e a austenita restante fica mais rica em carbono. Logo acima de ${F.tEd} °C essa austenita tem ${F.cEd} wt% C, e a ${F.tEd} °C ela vira perlita. A ferrita formada primeiro é a <b>ferrita proeutetoide</b>.</p>
      <p>As quantidades, pela regra da alavanca logo abaixo de ${F.tEd} °C:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>Contando toda a ferrita (também a da perlita) contra toda a cementita, uma linha de amarração de ${F.aMax} a ${F.cFe3C} wt% C dá ${pc(M.TOT_A)} de ferrita e ${pc(M.TOT_C)} de cementita.</p>
      <p>Um aço <b>hipereutetoide</b>, com mais de ${F.cEd} wt% C, forma primeiro <b>cementita proeutetoide</b> ao longo dos contornos de grão da austenita. Com ${M.FEC_C1} wt% C, isso é (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)} do aço, e o resto vira perlita. Mais carbono significa mais cementita: mais duro e mais resistente, menos dúctil.</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "Ferrita proeutetoide e perlita",
  },
  {
    kicker: '5.9', title: "Tratamento térmico do aço", sub: "tempo, temperatura e martensita",
    body: `
      <p class="lede">O diagrama de fases diz o que se forma quando há tempo. O tratamento térmico consiste em não dar tempo.</p>
      <p>Um <b>diagrama de transformação isotérmica</b> (TTT, de tempo–temperatura–transformação) é feito temperando pequenas amostras de austenita até uma temperatura, mantendo-as ali e medindo o tempo da transformação. Numa escala de tempo logarítmica, as curvas de início (vermelho) e de fim têm forma de C. Logo abaixo de ${M.TTT.tE} °C a transformação é lenta, porque a tendência a se transformar é pequena; em baixa temperatura é lenta porque o carbono se difunde devagar. Ela é mais rápida no <b>nariz</b>, entre os dois. (As curvas aqui são hipotéticas, com a forma das de um aço eutetoide.)</p>
      <ul><li>Mantida acima do nariz (percurso vermelho, ${M.HOLD.t} °C), a austenita se torna <b>perlita grossa</b>; mantida logo acima do nariz, <b>perlita fina</b>.</li>
        <li>Mantida abaixo do nariz, ela se torna <b>bainita</b>: agulhas finas de ferrita com partículas de cementita.</li>
        <li><b>Temperada</b> além do nariz (azul) até abaixo de <i>M</i><sub>s</sub>, não há tempo para difundir. A austenita CFC cisalha em <b>martensita</b>, um ferro tetragonal de corpo centrado com todo o carbono preso dentro. A mudança não precisa de difusão e acontece quase instantaneamente.</li></ul>
      <p>A martensita é a microestrutura mais dura e mais resistente de um aço, e a mais frágil. Por isso ela é <b>revenida</b>: reaquecida entre 250 e 650 °C, onde partículas finas de cementita precipitam. A <b>martensita revenida</b> cede um pouco de resistência em troca de muito mais ductilidade e tenacidade, e é assim que se usa a maioria das peças de aço de alta resistência.</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "Um diagrama de transformação isotérmica",
  },
];

export const PLATES = {
  limit: { text: "O limite de solubilidade da sacarose na água: o máximo que se dissolve em cada temperatura.", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "Abaixo do limite: uma fase, o xarope. Todo o açúcar está dissolvido.", facts: () => [] },
  twophase: { text: "Acima do limite: duas fases, um xarope saturado e açúcar sólido.", facts: () => [] },
  mixture: { text: "Uma mistura de 72 wt% de açúcar, esfriando. É um xarope claro enquanto quente e solta açúcar sólido ao passar do limite.", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["limite ali", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "A liquidus (superior) e a solidus (inferior) do cobre–níquel, desenhadas pela linha de amarração do livro a 1250 °C.", facts: () => [["Cu funde", `${C.tmCu} °C`], ["Ni funde", `${C.tmNi} °C`]] },
  alphaL: { text: "A região de duas fases α + L: uma liga aqui é em parte sólida, em parte líquida.", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `Uma liga de cobre com ${C.c0} wt% de níquel, esfriando devagar a partir do estado fundido.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "A linha de amarração através de α + L na temperatura da liga. As extremidades dão as composições das fases; a regra da alavanca dá as quantidades.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "A liga ao microscópio: grãos de α sólida (vermelho) crescendo no líquido até ele acabar.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "O diagrama chumbo–estanho: linhas liquidus descendo até o eutético, linhas solidus e as linhas solvus que limitam quanto α e β podem dissolver.", facts: () => [["Pb funde", `${P.tmPb} °C`], ["Sn funde", `${P.tmSn} °C`], ["α máx.", `${P.aMax} wt% Sn`], ["β mín.", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "O ponto eutético: o menor ponto de fusão de qualquer liga chumbo–estanho. A isoterma que passa por ele vai do limite de solubilidade de α ao de β.", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `A liga de ${X.c0} wt% Sn de 5.4 e 5.5, esfriando a partir do estado fundido.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "Ao microscópio: grãos de α primária (vermelho) e, depois de 183 °C, o eutético ao redor deles, camadas finas de α e β (escuro).", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "O diagrama ferro–carbeto de ferro, desenhado como retas entre os pontos principais; o pequeno canto da ferrita δ, no alto à esquerda, foi omitido.", facts: () => [["C máx. de α", `${F.aMax} wt%`], ["C máx. de γ", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "O eutetoide: austenita dessa composição se transforma em ferrita e cementita a uma só temperatura.", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "O campo da austenita (γ): ferro CFC com carbono dissolvido. Os aços são aquecidos até ele antes do tratamento térmico.", facts: () => [["α ↔ γ, Fe puro", `${F.a3Fe} °C`], ["C máx. de γ", `${F.gMax} wt% a ${F.tEt} °C`]] },
  steel: { text: `Um aço de ${M.FEC_C0} wt% C esfriando devagar a partir da austenita.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "Ao microscópio: a ferrita proeutetoide (vermelho) se forma primeiro e depois a austenita restante vira perlita (camadas escuras).", facts: () => [["ferrita primeiro", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "Austenita da composição eutetoide, logo abaixo de 727 °C, onde ela deixa de ser estável.", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "Placas de ferrita: ferro CCC com quase nenhum carbono.", facts: () => [["na perlita", pc(1 - M.PEARL_C)]] },
  cementite: { text: "Placas de cementita, Fe₃C: duras e frágeis, com quase todo o carbono.", facts: () => [["na perlita", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "Átomos de carbono saltando por uma curta distância na frente de crescimento, saindo da nova ferrita e entrando na nova cementita.", facts: () => [] },
  start: { text: "A curva de início: quando a transformação começa, em cada temperatura de manutenção. Hipotética.", facts: () => [['nose', `${M.TTT.nose} °C, cerca de ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "A curva de fim: o tempo em que a transformação está completa.", facts: () => [] },
  ms: { text: "A temperatura de início da martensita (contínua) e a temperatura em que ela chega a 90% (tracejada). Valores hipotéticos.", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "A temperatura eutetoide: acima dela, a austenita é estável e nada se transforma.", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "Uma têmpera: resfriada rápido o bastante para escapar do nariz e depois abaixo de M_s. O resultado é martensita.", facts: () => [] },
  hold: { text: "Resfriado até 650 °C e mantido: o aço cruza a curva de início e depois a de fim, e vira perlita grossa.", facts: () => [["começa após", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["termina após", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};

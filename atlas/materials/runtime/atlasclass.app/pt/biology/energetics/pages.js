// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Energética celular", sub: "enzimas, luz e respiração",
    body: `
      <p class="lede">Uma célula é um sistema altamente ordenado, e a ordem custa energia. Todo ser vivo precisa de um suprimento constante dela e o obtém por meio de reações que as enzimas conduzem.</p>
      <p>À esquerda, um <b>cloroplasto</b> capta energia luminosa e a armazena na glicose, liberando O<sub>2</sub>. À direita, uma <b>mitocôndria</b> decompõe a glicose com esse O<sub>2</sub>, de volta a CO<sub>2</sub> e H<sub>2</sub>O, e guarda a energia liberada no <b>ATP</b>, a molécula que a célula gasta.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>A fotossíntese percorre essa equação ao contrário, movida pela luz. A matéria circula; a energia não. Ela entra como luz e sai como calor.</p>
      <p>Este capítulo desmonta as enzimas que aceleram cada etapa, o acoplamento que permite ao ATP pagar o trabalho e as duas vias: a fotossíntese e a respiração celular.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "A matéria circula, a energia flui",
  },
  {
    kicker: '3.1', title: "Enzimas", sub: "um bolso moldado para um só substrato",
    body: `
      <p class="lede">Uma <b>enzima</b> é um catalisador, quase sempre uma proteína, que acelera uma reação sem ser consumido.</p>
      <p>A molécula sobre a qual ela age é o <b>substrato</b>. O substrato se liga ao <b>sítio ativo</b>, uma cavidade na proteína dobrada, revestida por cadeias laterais de aminoácidos. Para a reação ocorrer, a <b>forma e a carga</b> do substrato precisam ser compatíveis com o sítio ativo: uma cadeia lateral com carga positiva atrai uma região do substrato com carga negativa, e uma região apolar segura outra apolar.</p>
      <p>É por isso que uma enzima é <b>específica</b>. Na figura, a molécula azul tem a forma errada; ela passa ao largo e nada acontece.</p>
      <p>Quando o substrato se liga, a enzima muda levemente de forma e se fecha em torno dele: o <b>encaixe induzido</b>. O complexo enzima–substrato tensiona a ligação a ser rompida, os produtos são liberados e a enzima fica livre para receber outro substrato, inalterada.</p>
      <p>A forma do sítio ativo vem do dobramento 3-D da proteína; por isso, qualquer coisa que altere o dobramento altera o que a enzima consegue fazer (3.2).</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "Ligar, encaixar, reagir, liberar",
  },
  {
    kicker: '3.1', title: "Reduzindo a barreira", sub: "energia de ativação",
    body: `
      <p class="lede">Mesmo uma reação que libera energia precisa antes ser empurrada por cima de uma colina. A altura dessa colina é a <b>energia de ativação</b>, <i>E</i><sub>a</sub>.</p>
      <p>A figura mostra a energia livre <i>G</i> ao longo da reação. Sem a enzima (tinta), <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol; poucas moléculas têm energia suficiente para atravessar, então a reação é lenta. A enzima (vermelho) oferece um caminho com <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol, e muito mais moléculas conseguem passar.</p>
      <table class="data">
        <tr><th></th><th>sem enzima</th><th>com enzima</th></tr>
        <tr><td>energia de ativação (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>Δ<i>G</i> da reação (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>Com essas barreiras, na temperatura do corpo a reação catalisada ocorre cerca de ${sci(M.SPEEDUP)} vezes mais rápido.</p>
      <p>O que a enzima <b>não</b> muda: a energia dos reagentes e dos produtos, então o Δ<i>G</i> é o mesmo, e o sentido da reação. A enzima acelera uma reação que aconteceria de qualquer modo; ela não faz uma reação que exige energia ocorrer sozinha.</p>
`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "A mesma reação, uma colina mais baixa",
  },
  {
    kicker: '3.2', title: "Temperatura e pH", sub: "cada enzima tem suas condições ideais",
    body: `
      <p class="lede">Uma enzima funciona mais rápido em uma temperatura e um pH <b>ótimos</b>. Longe deles, a velocidade cai.</p>
      <p><b>Temperatura.</b> O aquecimento acelera as moléculas, que colidem com mais frequência e com mais energia: abaixo do ótimo a velocidade aumenta, muitas vezes cerca de ${M.TEMP.q10}× a cada 10 °C. Acima dele, o calor rompe as ligações de hidrogênio e outras interações fracas que mantêm a forma da proteína, o sítio ativo perde a forma e a velocidade despenca. Isso é a <b>desnaturação</b>. Na figura, o ótimo é de cerca de ${Math.round(M.T_OPT)} °C, típico de uma enzima humana.</p>
      <p><b>Q<sub>10</sub>.</b> O fator pelo qual a velocidade muda a cada 10 °C. Se uma reação ocorre a ${Q.r1} μmol/min a ${Q.T1} °C e a ${Q.r2} μmol/min a ${Q.T2} °C:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> A concentração de H<sup>+</sup> altera as cargas das cadeias laterais, o que muda o dobramento da proteína e as cargas no sítio ativo. A pepsina atua no estômago (pH ótimo ${M.PH.pepsin}); a tripsina, no intestino delgado (pH ótimo ${M.PH.trypsin}).</p>
      <p>A desnaturação às vezes é reversível: se a forma volta quando as condições voltam, a atividade também volta.</p>
`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "Velocidade em função da temperatura e do pH",
  },
  {
    kicker: '3.2', title: "Concentração e inibidores", sub: "o que ocupa os sítios ativos",
    body: `
      <p class="lede">Com mais substrato, mais sítios ativos ficam ocupados a cada instante, então a velocidade aumenta, até que quase todos os sítios estejam ocupados e a velocidade se estabilize em <b>V<sub>max</sub></b> (aqui ${M.MM.Vmax} μmol/min).</p>
      <p>Nesse ponto, só mais <b>enzima</b> a torna mais rápida: com substrato em excesso, a velocidade é proporcional à concentração da enzima. O acúmulo de produtos também reduz a reação líquida.</p>
      <p>Um <b>inibidor</b> reduz a velocidade.</p>
      <table class="data">
        <tr><th></th><th>liga-se a</th><th>mais substrato</th></tr>
        <tr><td>competitivo</td><td>ao sítio ativo</td><td>vence a competição: mesma V<sub>max</sub></td></tr>
        <tr><td>não competitivo</td><td>a outro sítio (alostérico)</td><td>não ajuda: V<sub>max</sub> menor</td></tr>
      </table>
      <p>Um <b>inibidor competitivo</b> se parece com o substrato e ocupa o sítio ativo; com [S] alta, o substrato ganha a maioria dos sítios, então a curva azul ainda sobe em direção a ${M.MM.Vmax}. Um <b>inibidor não competitivo</b> liga-se a um <b>sítio alostérico</b> e muda a forma da enzima, de modo que o sítio ativo deixa de funcionar; a curva vermelha para em ${M.MM.VmaxNon}, por mais substrato que se adicione.</p>
      <p>As células usam isso: o produto final de uma via muitas vezes inibe alostericamente a sua primeira enzima (<b>inibição por retroalimentação</b>). Muitas enzimas também precisam de um <b>cofator</b> (um íon metálico, como Mg<sup>2+</sup>) ou de uma <b>coenzima</b> (uma molécula orgânica, muitas vezes derivada de uma vitamina) para assumir sua forma funcional.</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "Velocidade em função de [S] e dois inibidores",
  },
  {
    kicker: '3.3', title: "Energia celular", sub: "O ATP paga o que não acontece sozinho",
    body: `
      <p class="lede">A vida é ordenada, e a ordem não se mantém sozinha. Os sistemas vivos precisam de uma <b>entrada constante de energia</b>; ela é passada adiante em vias sequenciais e parte se perde como calor a cada etapa.</p>
      <p>Isso não viola a segunda lei da termodinâmica: a célula fica mais ordenada enquanto o ambiente fica mais desordenado, com a liberação de calor e de moléculas mais simples (CO<sub>2</sub>, H<sub>2</sub>O). Quando a entrada de energia cessa, a ordem se perde e o organismo morre.</p>
      <p>Uma reação com Δ<i>G</i> &lt; 0 libera energia (<b>exergônica</b>) e pode ocorrer sozinha. Uma com Δ<i>G</i> &gt; 0 precisa de energia (<b>endergônica</b>). A célula realiza uma reação endergônica <b>acoplando-a</b> a uma exergônica, geralmente a hidrólise do <b>ATP</b>.</p>
      <p><b>Exemplo.</b> Formação de glutamina a partir de glutamato e amônia:</p>
      <table class="data">
        <tr><th>reação</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>glutamato + NH<sub>3</sub> → glutamina</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>acoplada</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>O acoplamento é químico: o ATP transfere seu último fosfato ao glutamato, o glutamato fosforilado é menos estável e reage com o NH<sub>3</sub>, e o fosfato sai. O par tem Δ<i>G</i> &lt; 0, então a reação ocorre.</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "Acoplamento: o ATP impulsiona a síntese de glutamina",
  },
  {
    kicker: '3.4', title: "As reações da luz", sub: "luz, uma cadeia de elétrons e um gradiente de prótons",
    body: `
      <p class="lede">Nas membranas dos tilacoides do cloroplasto, a energia da luz é transformada na energia química do ATP e do NADPH.</p>
      <p><b>Captando a luz.</b> As clorofilas do <b>fotossistema II</b> e do <b>fotossistema I</b> absorvem luz, o que excita elétrons para um nível de energia mais alto. Outros pigmentos (clorofila <i>b</i>, carotenoides) absorvem outros comprimentos de onda e transmitem a energia; essa variedade de moléculas amplia a faixa de luz que a planta pode usar.</p>
      <p><b>A cadeia transportadora de elétrons.</b> Os elétrons excitados saem do PS II e passam por carreadores até o PS I, que os excita de novo, e depois até o NADP<sup>+</sup>, formando <b>NADPH</b>. O PS II repõe seus elétrons pela quebra da água: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. É daí que vem o O<sub>2</sub>.</p>
      <p><b>Quimiosmose.</b> A energia dos elétrons bombeia H<sup>+</sup> para o espaço tilacoide, e a quebra da água adiciona mais ali. O lúmen chega a cerca de pH ${M.PH_THY.lumen}, e o estroma a cerca de pH ${M.PH_THY.stroma}: ${M.PH_FOLD.toLocaleString('en')} vezes mais H<sup>+</sup> do lado de dentro. O H<sup>+</sup> só pode voltar a sair pela <b>ATP sintase</b>; o fluxo gira seu rotor, e o giro produz ATP a partir de ADP e P<sub>i</sub> no lado do estroma.</p>
      <p>A fotossíntese surgiu primeiro em procariontes (cianobactérias), cujo O<sub>2</sub> mudou a atmosfera da Terra; os cloroplastos descendem de uma célula assim.</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "A membrana do tilacoide",
  },
  {
    kicker: '3.4', title: "O ciclo de Calvin", sub: "carbono fixado em açúcar",
    body: `
      <p class="lede">No estroma, o ATP e o NADPH das reações da luz alimentam o <b>ciclo de Calvin</b>, que constrói açúcar a partir de CO<sub>2</sub>.</p>
      <p><b>Fixação.</b> A enzima rubisco liga cada CO<sub>2</sub> a um aceptor de 5 carbonos (RuBP); o produto se divide em duas moléculas de 3 carbonos.</p>
      <p><b>Redução.</b> O ATP e os elétrons do NADPH transformam essas moléculas no açúcar de 3 carbonos <b>G3P</b>.</p>
      <p><b>Regeneração.</b> A maior parte do G3P, com mais ATP, é rearranjada de volta no aceptor, para que o ciclo continue. O restante sai para formar glicose e outras moléculas.</p>
      <p><b>A contagem.</b> O carbono se conserva, então, para exportar um G3P de 3 carbonos, o ciclo precisa fixar ${Cv.co2} CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>por G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>por glicose (2 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>As reações da luz e o ciclo de Calvin dependem um do outro: o ciclo devolve ADP e NADP<sup>+</sup> para a membrana recarregar. No escuro, o ATP e o NADPH acabam e o ciclo para. Os nomes dos intermediários estão aqui apenas para acompanhar o carbono; a prova não pede esses nomes.</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "O carbono ao longo do ciclo de Calvin",
  },
  {
    kicker: '3.5', title: "Glicólise e ciclo de Krebs", sub: "desmontando a glicose",
    body: `
      <p class="lede">A respiração celular libera a energia da glicose passo a passo. As primeiras etapas retiram o carbono na forma de CO<sub>2</sub> e transferem os elétrons para transportadores.</p>
      <p>A <b>glicólise</b>, no citosol, divide a glicose em dois <b>piruvatos</b> de 3 carbonos. Ela investe ${G.atpIn} ATP e produz ${G.atpOut}, um saldo de ${G.atpOut - G.atpIn} ATP, e reduz ${G.nadh} NAD<sup>+</sup> a NADH. Não precisa de O<sub>2</sub>.</p>
      <p><b>Oxidação do piruvato.</b> O piruvato é levado para a matriz mitocondrial e convertido em <b>acetil-CoA</b>, liberando um CO<sub>2</sub> e formando um NADH.</p>
      <p>O <b>ciclo de Krebs</b>, na matriz, oxida o grupo acetil a 2 CO<sub>2</sub>, formando ATP, NADH e FADH<sub>2</sub>. Ele gira duas vezes por glicose.</p>
      <table class="data">
        <tr><th>por glicose</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>glicólise</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>oxidação do piruvato</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>ciclo de Krebs</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>total</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>Todos os seis carbonos da glicose saem como os 6 CO<sub>2</sub> da equação global. Até agora foram produzidos apenas ${M.SUBSTRATE_ATP} ATP; a maior parte da energia está nos ${M.NADH_TOTAL + M.FADH2_TOTAL} transportadores reduzidos.</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "Da glicose ao CO₂, por glicose",
  },
  {
    kicker: '3.5', title: "Fosforilação oxidativa", sub: "a cadeia, o gradiente e a ATP sintase",
    body: `
      <p class="lede">O NADH e o FADH<sub>2</sub> entregam seus elétrons à <b>cadeia transportadora de elétrons</b> na membrana mitocondrial interna. Nos procariontes, a cadeia fica na membrana plasmática.</p>
      <p>Os elétrons passam de um transportador a outro, cada um os retendo com mais força, e a energia liberada bombeia H<sup>+</sup> da matriz para o espaço intermembranas. No fim, o <b>O<sub>2</sub> é o aceptor final de elétrons</b>: ele recebe os elétrons e o H<sup>+</sup> e se torna água. Alguns procariontes usam outro aceptor final, como sulfato ou nitrato.</p>
      <p>O gradiente faz o H<sup>+</sup> voltar pela ATP sintase, que gira e produz ATP: é a <b>quimiosmose</b>, como no cloroplasto. O dobramento da membrana interna em <b>cristas</b> dá espaço para muitas cadeias.</p>
      <p><b>O rendimento.</b> Cerca de ${M.RESP.perNADH} ATP por NADH e ${M.RESP.perFADH2} por FADH<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>Isso corresponde a cerca de ${Math.round(M.EFFICIENCY * 100)}% dos ${M.GLUCOSE_KJ} kJ/mol da glicose mantidos como ATP (${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol); o restante é calor. Sem O<sub>2</sub>, a cadeia congestiona e para.</p>
      <p><b>Desacoplamento.</b> Se o H<sup>+</sup> vaza pela membrana sem passar pela ATP sintase, o transporte de elétrons continua, mas a energia do gradiente é liberada como calor. A gordura marrom faz isso de propósito, para manter os endotérmicos aquecidos.</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "A membrana mitocondrial interna",
  },
  {
    kicker: '3.5', title: "Fermentação", sub: "ATP sem oxigênio",
    body: `      <p class="lede">Sem O<sub>2</sub>, a glicólise ainda pode produzir ${M.FERM.atp} ATP por glicose, se houver NAD<sup>+</sup>.</p>
      <p>A glicólise transforma NAD<sup>+</sup> em NADH. Sem O<sub>2</sub> para esvaziar a cadeia, o NADH não consegue descarregar ali, e a célula logo ficaria sem NAD<sup>+</sup>. A <b>fermentação</b> o regenera: o piruvato (ou um produto dele) recebe os elétrons do NADH.</p>
      <table class="data">
        <tr><th></th><th>o piruvato se torna</th><th>onde</th></tr>
        <tr><td>fermentação láctica</td><td>lactato</td><td>células musculares, algumas bactérias</td></tr>
        <tr><td>fermentação alcoólica</td><td>etanol + CO<sub>2</sub></td><td>leveduras, algumas bactérias</td></tr>
      </table>
      <p>A fermentação em si não produz ATP; ela mantém a glicólise funcionando. Com O<sub>2</sub>, a mesma glicose rende cerca de ${M.ATP_TOTAL} ATP, ${M.AEROBIC_FOLD} vezes mais. Uma célula que fermenta precisa consumir glicose muito mais rápido para obter o mesmo ATP.</p>
      <p>A glicólise existe em quase todos os organismos e não precisa de O<sub>2</sub> nem de organelas envoltas por membrana, evidência de que surgiu cedo, antes de haver O<sub>2</sub> na atmosfera.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "Reciclando o NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["voltas do rotor", (s.c / M.SYN.turn).toFixed(1)], ["ATP produzido", `${M.atpMade(s.c)}`], ["ATP por volta", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "A organela da fotossíntese em plantas e algas. Dentro do seu envelope de duas membranas, pilhas de tilacoides abrigam as reações luminosas; o fluido ao redor, o estroma, abriga o ciclo de Calvin.", facts: () => [['makes', "glicose, O₂"], ['uses', "luz, CO₂, H₂O"]] },
  mitochondrion: { text: "A organela da respiração aeróbica. O ciclo de Krebs ocorre na matriz; a cadeia transportadora de elétrons e a ATP sintase ficam na membrana interna dobrada.", facts: () => [['makes', "ATP, CO₂, H₂O"], ['uses', "glicose, O₂"], ["ATP por glicose", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "A luz é a entrada de energia. Ela não é reciclada: a energia termina como calor, então o ciclo precisa de luz continuamente.", facts: () => [] },
  fuel: { text: "Os produtos da fotossíntese são os reagentes da respiração.", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "Os produtos da respiração são os reagentes da fotossíntese. Os átomos de carbono percorrem o ciclo.", facts: () => [] },
  atpOpen: { text: "A respiração guarda parte da energia da glicose como ATP, que a célula gasta em trabalho: construir moléculas, bombear íons, se mover.", facts: () => [["retido como ATP", `cerca de ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "Uma proteína dobrada numa forma com uma cavidade. Ela não é consumida: após cada reação, recebe outro substrato.", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["reações catalisadas", `${M.turnovers(s.c)}`]] },
  site: { text: "O sítio ativo: uma cavidade cuja forma e cujas cargas das cadeias laterais combinam com o substrato. Ao se ligar, ela se fecha um pouco em torno dele (ajuste induzido).", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "O substrato se liga, sofre tensão e se divide em dois produtos, que deixam o sítio.", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "Uma molécula de forma e carga erradas não consegue se ligar, então a enzima nada faz com ela. Isso é a especificidade.", facts: () => [] },
  uncat: { text: "Sem a enzima, as moléculas precisam subir uma barreira alta; poucas por vez têm energia, então a reação é lenta.", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "Com a enzima, a barreira é menor, e muito mais moléculas a cruzam por segundo. O início e o fim são os mesmos.", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["mais rápido em", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "A variação de energia livre dos reagentes aos produtos. Negativa: a reação libera energia. A enzima não a altera.", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "Abaixo do ótimo, mais calor significa colisões mais rápidas; acima dele, a enzima se desnatura e a velocidade despenca.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `${M.rateT(T).toFixed(2)} do máximo`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "O calor rompe as ligações fracas que mantêm as dobras da proteína. O sítio ativo perde a forma e não consegue mais ligar o substrato.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "Uma enzima do estômago que digere proteínas, onde o pH é cerca de 2.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "Uma enzima do intestino delgado que digere proteínas, onde o pH é cerca de 8.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "Sem inibidor, a velocidade aumenta com [S] e se estabiliza conforme os sítios ativos se enchem.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "Um inibidor competitivo: mais lento com [S] baixa, mas com [S] alta o substrato ganha os sítios e a velocidade se aproxima do mesmo Vmax.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "Um inibidor não competitivo: uma fração das enzimas fica inativa qualquer que seja [S], então o topo é menor.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "O inibidor se parece com o substrato e ocupa o sítio ativo. Quando ele sai, um substrato pode entrar: os dois competem.", facts: () => [] },
  nonEnz: { text: "O inibidor se liga a um sítio alostérico, longe do sítio ativo, e a enzima muda de forma. O substrato não se encaixa mais.", facts: () => [] },
  atp: { text: "Trifosfato de adenosina. Seus três fosfatos se repelem; transferir o último para outra molécula libera energia.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "O glutamato recebe o fosfato do ATP; depois a amônia o substitui, formando glutamina.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "Sozinha, a reação precisa de energia (ΔG > 0) e não ocorre.", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "Hidrolisar o ATP libera energia (ΔG < 0).", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "Acopladas, as variações de ΔG se somam. A soma é negativa, então a reação acoplada ocorre.", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "A membrana do tilacoide: uma bicamada de fosfolipídios que o H⁺ não atravessa, exceto pela ATP sintase. É isso que permite formar um gradiente.", facts: () => [["pH do lúmen", `≈ ${M.PH_THY.lumen}`], ["pH do estroma", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "Fotossistema II: os pigmentos absorvem luz e excitam elétrons, que saem para a cadeia. Ele recupera elétrons da água, liberando O₂ e H⁺ no lúmen.", facts: () => [['gives', "elétrons excitados, O₂, H⁺"]] },
  cyt: { text: "O complexo citocromo passa elétrons do PS II para o PS I e usa a energia deles para bombear H⁺ para o lúmen.", facts: () => [] },
  psi: { text: "O fotossistema I absorve luz de novo e reexcita os elétrons, o suficiente para reduzir o NADP⁺.", facts: () => [] },
  ndpr: { text: "A NADP⁺ redutase coloca dois elétrons e um H⁺ no NADP⁺, formando NADPH no lado do estroma.", facts: () => [] },
  synthT: { text: "ATP sintase: o H⁺ que flui a favor do gradiente, do lúmen para o estroma, gira o rotor; a haste em rotação produz ATP na cabeça.", facts: syn },
  eT: { text: "Elétrons da água: excitados pela luz no PS II, ao longo da cadeia, excitados de novo no PS I, até o NADP⁺.", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "O H⁺ se acumula no lúmen, vindo da bomba do citocromo e da quebra da água. Ele só pode voltar pela ATP sintase.", facts: () => [["mais H⁺ no lúmen", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "Luz absorvida pela clorofila e pelos pigmentos acessórios.", facts: () => [] },
  waterT: { text: "O PS II quebra a água para repor os elétrons perdidos. O O₂ liberado na fotossíntese vem da água, não do CO₂.", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "O NADPH, o transportador de elétrons reduzido, vai para o ciclo de Calvin junto com o ATP.", facts: () => [] },
  cycle: { text: "O ciclo de Calvin no estroma. Os esqueletos de carbono percorrem o ciclo: aceptores de 5 carbonos recebem CO₂, viram açúcares de 3 carbonos e são reconstruídos.", facts: () => [["por G3P", `${Cv.co2} CO₂, ${M.CALVIN_ATP} ATP, ${Cv.nadph} NADPH`]] },
  rubisco: { text: "A rubisco fixa o CO₂: ela o liga ao aceptor de 5 carbonos. É provavelmente a proteína mais abundante da Terra.", facts: () => [] },
  co2in: { text: "CO₂ do ar, pelos estômatos, até o estroma.", facts: () => [["por glicose", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "O ATP e o NADPH das reações luminosas pagam a redução e a regeneração.", facts: () => [["ATP por glicose", `${M.PER_GLUCOSE.atp}`], ["NADPH por glicose", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P: o açúcar de três carbonos que o ciclo exporta. Dois formam uma glicose; ele também forma sacarose, amido, aminoácidos e lipídios.", facts: () => [] },
  membK: { text: "As membranas externa e interna da mitocôndria. O piruvato é transportado através de ambas até a matriz.", facts: () => [] },
  glycolysis: { text: "A glicólise divide a glicose (6 C) em dois piruvatos (3 C cada) no citosol: 2 ATP consumidos, 4 produzidos, 2 NADH.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP líquido até agora", `${v.atp}`], ["NADH até agora", `${v.nadh}`]]; } },
  oxid: { text: "Cada piruvato perde um carbono como CO₂, e o grupo acetil de 2 carbonos que resta entra no ciclo de Krebs como acetil-CoA.", facts: () => [["por glicose", "2 CO₂, 2 NADH"]] },
  krebs: { text: "O grupo acetil se junta a um aceptor de 4 carbonos; ao longo do ciclo, dois carbonos saem como CO₂ e o aceptor é reconstruído. Uma vez por acetil-CoA, duas por glicose.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP até agora", `${v.atp}`], ["NADH até agora", `${v.nadh}`], ["FADH₂ até agora", `${v.fadh2}`], ["CO₂ até agora", `${v.co2}`]]; } },
  membM: { text: "A membrana mitocondrial interna, impermeável ao H⁺ exceto pela ATP sintase.", facts: () => [] },
  cI: { text: "O complexo I recebe dois elétrons do NADH e bombeia H⁺ para fora da matriz.", facts: () => [] },
  cII: { text: "O complexo II recebe elétrons do FADH₂, mas não bombeia H⁺, por isso o FADH₂ rende menos ATP que o NADH.", facts: () => [["ATP por FADH₂", `≈ ${M.RESP.perFADH2}`], ["ATP por NADH", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "O complexo III passa os elétrons adiante e bombeia H⁺.", facts: () => [] },
  cIV: { text: "O complexo IV passa os elétrons ao O₂, que com H⁺ vira água, e bombeia H⁺. O cianeto o bloqueia, e a cadeia inteira para.", facts: () => [] },
  synthM: { text: "ATP sintase: o H⁺ que volta para a matriz gira o rotor, e a cabeça produz ATP a partir de ADP e Pᵢ.", facts: syn },
  eM: { text: "Elétrons do NADH (no complexo I) e do FADH₂ (no complexo II), ao longo da cadeia até o O₂.", facts: () => [] },
  hM: { text: "H⁺ bombeado para o espaço intermembranar. O retorno deles pela ATP sintase produz a maior parte do ATP da célula.", facts: () => [] },
  oxygen: { text: "O O₂ é o aceptor final de elétrons. Sem ele, os elétrons não têm para onde ir, a cadeia congestiona e o bombeamento para.", facts: () => [] },
  nadhM: { text: "Os transportadores carregados da glicólise, da oxidação do piruvato e do ciclo de Krebs.", facts: () => [["NADH por glicose", `${M.NADH_TOTAL}`], ["FADH₂ por glicose", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "A membrana acima é um pequeno trecho de uma crista.", facts: () => [] },
  fermGly: { text: "A glicólise ainda ocorre sem O₂, produzindo 2 ATP por glicose, desde que haja NAD⁺ disponível.", facts: () => [["ATP por glicose", `${M.FERM.atp}`]] },
  fermStation: { text: "Fermentação: o piruvato recebe os elétrons do NADH e vira lactato (ou, nas leveduras, etanol e CO₂).", facts: () => [["ATP produzido aqui", '0']] },
  nadLoop: { text: "As mesmas moléculas de NAD⁺ circulam: carregadas na glicólise, esvaziadas na fermentação. Sem esse ciclo, a glicólise pararia.", facts: () => [] },
  yieldBars: { text: "ATP por glicose, fermentação em comparação com respiração aeróbica.", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};

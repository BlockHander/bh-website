// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Membranas e potenciais", sub: "a bicamada, os gradientes de íons e a equação de Nernst",
    body: `
      <p class="lede">Toda célula é envolta por uma película de gordura de duas moléculas de espessura. Ela mantém o interior dentro, deixa passar as coisas certas e sustenta através de si uma voltagem que alimenta boa parte do que a célula faz.</p>
      <p>O capítulo constrói a membrana aos poucos: os lipídios e como se movem, as proteínas inseridas neles, a bomba que cria os gradientes de sódio e potássio e a eletroquímica que transforma esses gradientes no potencial de repouso de toda célula animal.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Um trecho de bicamada",
  },
  {
    kicker: '2.1', title: "A bicamada lipídica", sub: "um fluido bidimensional",
    body: `
      <p class="lede">Os fosfolipídios são <b>anfipáticos</b>: uma cabeça hidrofílica e duas caudas hidrofóbicas de ácido graxo. Na água, eles se organizam sozinhos, sem ajuda, em uma bicamada com cerca de ${M.BI.thick} nm de espessura, com as caudas escondidas no meio.</p>
      <p>Os dois folhetos são diferentes. Na membrana plasmática:</p>
      <table class="data">
        <tr><th>lipídio</th><th>onde</th><th>observação</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>A assimetria é mantida por enzimas (flipases) que movem lipídios específicos de um lado para o outro. Quando uma célula morre por apoptose, a fosfatidilserina aparece em sua face externa, um sinal que diz aos macrófagos para comê-la. Os glicolipídios só são encontrados no folheto externo.</p>
      <p>Dentro de um folheto, os lipídios se movem livremente: um fosfolipídio troca de lugar com um vizinho cerca de 10<sup>7</sup> vezes por segundo. Seu coeficiente de difusão lateral é cerca de <i>D</i> = ${M.BI.D} µm²/s, e em duas dimensões a distância típica percorrida no tempo <i>t</i> é</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>de modo que ele leva cerca de ${M.CELL_CROSS} s para vagar de um lado a outro de uma célula de 20 µm. Passar de um folheto para o outro (flip-flop) é raro: sem uma flipase, menos de uma vez por mês para a maioria dos fosfolipídios, porque a cabeça polar teria de atravessar o núcleo oleoso.</p>
      <p>A fluidez depende das caudas. Caudas mais curtas e ligações duplas <i>cis</i> (dobras) mantêm a bicamada fluida; caudas saturadas longas se empacotam e a enrijecem. O colesterol, cerca de uma molécula por fosfolipídio nas membranas plasmáticas de animais, preenche os espaços e torna a bicamada menos deformável e menos permeável.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Um lipídio vagando em seu folheto",
  },
  {
    kicker: '2.2', title: "Proteínas de membrana", sub: "como as proteínas ficam em uma bicamada",
    body: `
      <p class="lede">Os lipídios formam a barreira; as proteínas fazem o trabalho: transporte, sinalização, ancoragem. Em massa, uma membrana plasmática é mais ou menos metade proteína.</p>
      <p>As proteínas <b>integrais</b> (transmembrana) atravessam a bicamada. Suas partes que cruzam a membrana precisam esconder o esqueleto polar do núcleo oleoso, o que fazem de duas maneiras. Uma <b>hélice α</b> faz ligações de hidrogênio com o próprio esqueleto; cada resíduo acrescenta ${M.HELIX.rise} nm ao longo do eixo, de modo que, para atravessar um núcleo hidrofóbico de ${M.HELIX.core} nm, ela precisa de</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>resíduos, em sua maioria hidrofóbicos. As proteínas podem atravessar uma vez (passagem única, como muitos receptores) ou muitas vezes (passagem múltipla: as sete hélices de um receptor acoplado à proteína G). Um <b>barril β</b> enrola fitas β em um cilindro, como nas porinas das membranas externas de bactérias e mitocôndrias.</p>
      <p>Um <b>gráfico de hidropatia</b> encontra as hélices apenas pela sequência: calcula-se a média da hidrofobicidade de cada resíduo em uma janela de cerca de ${M.HYD.window} resíduos e procuram-se trechos acima de um limiar (cerca de ${M.HYD.threshold} na escala de Kyte–Doolittle). A proteína da figura, um exemplo inventado, tem um, então provavelmente é de passagem única.</p>
      <p>As proteínas <b>periféricas</b> se ligam à superfície ou a outras proteínas e saem com uma lavagem salina; as proteínas <b>ancoradas por lipídio</b> ficam penduradas em um ácido graxo ou em uma âncora de GPI. As proteínas integrais exigem detergentes, que tomam o lugar dos lipídios em volta do trecho hidrofóbico. A face externa da membrana plasmática é recoberta por açúcares ligados a proteínas e lipídios, o glicocálice.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "Quatro maneiras de ficar em uma membrana",
  },
  {
    kicker: '2.3', title: "Gradientes de íons", sub: "a bomba de Na⁺/K⁺",
    body: `
      <p class="lede">O lado de dentro e o de fora de uma célula são soluções diferentes. Concentrações típicas de mamíferos:</p>
      <table class="data">
        <tr><th>íon</th><th>fora</th><th>dentro</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>Os gradientes de sódio e potássio são criados pela <b>bomba de Na⁺/K⁺</b> (Na⁺/K⁺-ATPase), uma <b>bomba do tipo P</b>: ela se fosforila com ATP, e o fosfato troca o lado para o qual seus sítios de ligação estão voltados. Cada ciclo:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>Saem três cargas para cada duas que entram, então a própria bomba produz uma pequena corrente: ela é <b>eletrogênica</b>, com ${M.NET_CHARGE} carga positiva saindo por ciclo. Ela usa ${M.PUMP.share} do ATP de uma célula animal típica, e mais nas células nervosas. A ouabaína e a digoxina a bloqueiam.</p>
      <p>Os gradientes são energia armazenada. O Na⁺ que volta correndo move os <b>transportadores acoplados</b>: o simporte de Na⁺–glicose do revestimento do intestino leva a glicose contra o seu próprio gradiente, e o trocador de Na⁺–Ca²⁺ empurra o Ca²⁺ para fora. O cálcio é mantido 10,000 vezes mais baixo por dentro por bombas próprias, de modo que uma pequena entrada de Ca²⁺ pode servir de sinal.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "A bomba de Na⁺/K⁺ em ação",
  },
  {
    kicker: '2.4', title: "O potencial de Nernst", sub: "quando um gradiente e uma voltagem se equilibram",
    body: `
      <p class="lede">Suponha que uma membrana seja permeável apenas ao K⁺. O K⁺ vaza para fora a favor do seu gradiente, levando carga positiva, e o interior fica negativo até que a voltagem puxe o K⁺ de volta com tanta força quanto o gradiente o empurra para fora.</p>
      <p>Esse equilíbrio é o <b>potencial de equilíbrio</b> do íon, dado pela equação de Nernst (interior em relação ao exterior):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>Para as concentrações de 2.3:</p>
      <table class="data">
        <tr><th>íon</th><th><i>z</i></th><th>fora/dentro</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>Bastam pouquíssimos íons para criar a voltagem. A membrana é um capacitor de cerca de ${M.CAP * 1e6} µF/cm²; para uma célula de 20 µm de diâmetro a −70 mV, a carga separada é de cerca de ${f(M.IONS_MOVED / 1e6)} milhões de íons, contra aproximadamente ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> K⁺ por dentro: cerca de ${f(M.IONS_MOVED / M.K_HELD * 1e5)} em cada 100,000. As concentrações não mudam de forma mensurável.</p>
      <p>Na figura, a concentração de K⁺ por fora cai de igual até um centésimo da de dentro: cada passo de dez vezes move <i>E</i><sub>K</sub> em ${f(M.SLOPE)} mV.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K em função da razão de K⁺",
  },
  {
    kicker: '2.5', title: "O potencial de repouso", sub: "a equação de Goldman",
    body: `
      <p class="lede">Uma membrana real deixa vazar mais de um íon, então sua voltagem se estabelece entre os potenciais de equilíbrio deles, mais perto do íon ao qual ela é mais permeável.</p>
      <p>A <b>equação de Goldman–Hodgkin–Katz</b> pondera cada íon por sua permeabilidade <i>P</i> (nos ânions, dentro e fora são trocados):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>Em repouso, os canais de vazamento de K⁺ dominam: <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}. Com as concentrações de 2.3,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>perto de <i>E</i><sub>K</sub> (${f(M.EK, 0)} mV), mas puxada para cima pelo vazamento de Na⁺. A figura varre <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> de um centésimo a cem: a voltagem sobe de perto de <i>E</i><sub>K</sub> para perto de <i>E</i><sub>Na</sub>. É isso que é um potencial de ação: os canais de Na⁺ dependentes de voltagem se abrem, <i>P</i><sub>Na</sub> salta para cerca de 20 vezes <i>P</i><sub>K</sub>, e a membrana oscila até cerca de ${f(M.VPEAK, 0)} mV antes que os canais de K⁺ a tragam de volta.</p>
      <p>A bomba não cria o potencial de repouso diretamente (sua parte eletrogênica é de alguns milivolts). Ela mantém os gradientes que os canais de vazamento transformam em voltagem.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "Voltagem em função da permeabilidade",
  },
  {
    kicker: '2.6', title: "Canais iônicos", sub: "poros com portão, um de cada vez",
    body: `
      <p class="lede">Um canal é um poro cheio de água que deixa passar um só tipo de íon, rapidamente, quando está aberto. Os canais abrem e fecham ao acaso, mas as probabilidades são definidas pelo seu <b>portão</b>.</p>
      <table class="data">
        <tr><th>aberto por</th><th>exemplo</th></tr>
        <tr><td>voltagem</td><td>os canais de Na⁺ e K⁺ do potencial de ação</td></tr>
        <tr><td>um ligante</td><td>o receptor de acetilcolina do músculo</td></tr>
        <tr><td>estiramento</td><td>os canais das células ciliadas do ouvido, do tato (Piezo)</td></tr>
      </table>
      <p>O <b>filtro de seletividade</b> do canal de K⁺ é um anel de oxigênios carbonílicos do esqueleto, espaçados de modo a substituir a água que o K⁺ perde ao entrar. O Na⁺, menor, se encaixa mal neles e fica de fora, e por isso o canal deixa passar o K⁺ cerca de 10,000 vezes melhor que o Na⁺ (Roderick MacKinnon, Prêmio Nobel de Química de 2003).</p>
      <p>O <b>patch clamp</b> (Erwin Neher e Bert Sakmann, Prêmio Nobel de 1991) veda uma pipeta de vidro sobre um trecho de membrana com um único canal e registra sua corrente: degraus entre zero e um valor fixo. O valor segue a lei de Ohm com a força motriz <i>V</i> − <i>E</i>. Um canal de K⁺ de condutância ${M.CH.g * 1e12} pS mantido a ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>o que dá cerca de ${f(M.PER_S / 1e6)} milhões de íons K⁺ por segundo (<i>i</i>/<i>e</i>). No registro hipotético da figura, o canal fica aberto ${f(M.P_OPEN * 100, 0)}% do tempo; a corrente de uma célula é a soma de milhares desses canais.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "Um canal, uma corrente",
  },
];

export const PLATES = {
  bilayer: { text: "As cabeças ficam voltadas para a água dos dois lados; as caudas se encontram no meio. Os lipídios se agitam e trocam de lugar dentro de cada folheto.", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "raro sem uma flipase"]] },
  wanderer: { text: "Um fosfolipídio vermelho difundindo-se no folheto externo e um azul no folheto interno. Nenhum muda de folheto.", facts: () => [['D', `${M.BI.D} µm²/s`], ["em 1 s", `≈ ${M.RMS_1S} µm`], ["ao longo de 20 µm", `≈ ${M.CELL_CROSS} s`]] },
  single: { text: "Uma hélice α de resíduos em sua maioria hidrofóbicos atravessa a bicamada uma vez.", facts: () => [["resíduos para atravessar", `≈ ${M.RESIDUES}`], ["avanço por resíduo", `${M.HELIX.rise} nm`]] },
  multi: { text: "Sete hélices em um feixe, como em um receptor acoplado à proteína G; alças as unem em faces alternadas.", facts: () => [['crossings', '7']] },
  betabarrel: { text: "Fitas β se ligam por pontes de hidrogênio lado a lado e se enrolam em um barril; os resíduos voltados para fora são hidrofóbicos.", facts: () => [["encontrado em", "porinas de membranas externas"]] },
  periph: { text: "Presa à face citosólica por outras proteínas ou por cabeças de lipídios; uma lavagem salina a solta.", facts: () => [["atravessa a bicamada", 'no']] },
  hydropathy: { text: "A hidropatia com a média calculada em uma janela deslizante; o trecho acima do limiar é provavelmente uma hélice que atravessa a membrana. A proteína é hipotética.", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "Um ciclo: 3 Na⁺ se ligam por dentro, o ATP fosforila a bomba, ela vira para fora e os libera, 2 K⁺ se ligam, o fosfato sai e ela vira de volta.", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["carga líquida para fora por ciclo", `+${M.NET_CHARGE}`]] },
  gradients: { text: "O resultado: Na⁺ (vermelho) concentrado por fora, K⁺ (azul) por dentro.", facts: () => [['Na⁺', `${M.IONS['Na⁺'].out} fora, ${M.IONS['Na⁺'].in} dentro (mM)`], ['K⁺', `${M.IONS['K⁺'].out} fora, ${M.IONS['K⁺'].in} dentro (mM)`]] },
  nernstLine: { text: "A voltagem que equilibra exatamente um gradiente de K⁺: 61.5 mV para cada razão de dez vezes à temperatura do corpo.", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "Uma membrana que deixa passar só K⁺, com K⁺ a 140 mM por dentro e menos por fora.", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "Os potenciais em que o K⁺ e o Na⁺ estariam, cada um, em equilíbrio.", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "A voltagem de Goldman à medida que P_Na/P_K muda: perto de E_K quando o K⁺ domina, perto de E_Na quando é o Na⁺.", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["em repouso", `${f(M.VREST)} mV`]]; } },
  channel: { text: "Quatro subunidades em volta de um poro central; o portão abaixo abre e fecha ao acaso.", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "A corrente pelo único canal ao longo do tempo: cerca de 1 pA quando aberto, zero quando fechado.", facts: () => [["corrente aberto", `${f(M.I1 * 1e12, 2)} pA`], ["íons por segundo", `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% do tempo`]] },
};

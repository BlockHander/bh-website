// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Entropia", sub: "a propriedade de que a segunda lei precisa",
    body: `
      <p class="lede">A segunda lei, como o capítulo 5 a enunciou, trata de ciclos e dispositivos. A <b>entropia</b> a transforma em uma propriedade, algo que todo estado tem, como <i>T</i> ou <i>h</i>, e isso permite aplicar a segunda lei a qualquer processo, passo a passo.</p>
      <p>Ponha um bloco a ${X.TH} K junto a outro a ${X.TL} K e deixe ${X.Q} kJ de calor passarem do quente para o frio. A energia se conserva: um perde ${X.Q} kJ e o outro os ganha. Mas as contas de entropia não fecham. A entropia do bloco quente cai ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K; a do bloco frio aumenta ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K. O total aumenta ${f(M.S_GEN, 2)} kJ/K.</p>
      <p>Ela sempre aumenta ou, no melhor dos casos, permanece a mesma. Essa é a segunda lei em sua forma mais geral, e este capítulo a constrói: a definição de entropia, como calcular variações de entropia, o diagrama T–s e o que significa “isentrópico” para turbinas e compressores reais.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "Calor do quente para o frio",
  },
  {
    kicker: '6.1', title: "A desigualdade de Clausius e a entropia", sub: "dS = δQ/T, ao longo de um caminho reversível",
    body: `
      <p class="lede">Tome um ciclo qualquer e some o calor que ele recebe, cada parcela dividida pela temperatura absoluta da fronteira onde ela cruza. Clausius mostrou que o resultado nunca é positivo:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>com igualdade apenas para um ciclo internamente reversível. Uma grandeza cuja integral cíclica é nula é uma propriedade, de modo que, para processos reversíveis, δ<i>Q</i>/<i>T</i> é a variação de uma. Clausius a chamou de <b>entropia</b>, <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>Sua unidade é kJ/K; a entropia específica <i>s</i> é dada em kJ/(kg·K). Na engenharia só importam as variações de entropia; a <b>terceira lei</b> fixa o ponto de zero absoluto (um cristal puro a 0 K tem entropia nula). Como <i>S</i> é uma propriedade, Δ<i>S</i> entre dois estados é o mesmo para todo processo, reversível ou não; a integral acima é apenas uma maneira de calculá-lo ao longo de um caminho reversível.</p>
      <p>O caso mais fácil é o do calor fornecido a uma única temperatura, uma <b>transferência de calor isotérmica</b>: Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>Exemplo.</b> Ferva ${M.BOIL.m} kg de água a 1 atm. São necessários <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg, tudo a ${B1.T} °C = ${f(M.BOIL_TK, 2)} K, então</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>que é o <i>s</i><sub>fg</sub> = ${B1.sfg} da tabela de vapor. No diagrama T–s, o caminho atravessa a campânula em linha reta, e a área sob ele é o calor.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "Ebulição a uma só temperatura",
  },
  {
    kicker: '6.2', title: "Geração de entropia e o aumento da entropia", sub: "S_ger ≥ 0",
    body: `
      <p class="lede">Para um processo que não é reversível, a desigualdade de Clausius dá Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>. A diferença é a <b>entropia gerada</b> pelas irreversibilidades, <i>S</i><sub>ger</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>A entropia pode ser transportada para dentro ou para fora com o calor (e, em sistemas abertos, com a massa), mas só pode ser <i>criada</i>, nunca destruída. Para um sistema isolado, ou um sistema mais suas vizinhanças, nada cruza a fronteira, então</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>Este é o <b>princípio do aumento de entropia</b>: um processo só pode ocorrer se <i>S</i><sub>ger</sub> > 0; ele é reversível se <i>S</i><sub>ger</sub> = 0; e é impossível se <i>S</i><sub>ger</sub> &lt; 0.</p>
      <p><b>Exemplo.</b> Os dois blocos: ${X.Q} kJ de ${X.TH} K a ${X.TL} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>Positivo, então o calor flui nesse sentido. Rode-o ao contrário, ${X.Q} kJ do frio para o quente, e <i>S</i><sub>ger</sub> = −${f(M.S_GEN, 3)} kJ/K: proibido, o que é de novo o enunciado de Clausius. Quanto mais próximas as duas temperaturas, menos entropia é gerada; sem nenhuma diferença de temperatura, a transferência seria reversível, e infinitamente lenta.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "Entropia gerada",
  },
  {
    kicker: '6.3', title: "O diagrama T–s", sub: "as áreas são calor",
    body: `
      <p class="lede">Para um processo internamente reversível, δ<i>Q</i> = <i>T</i> d<i>S</i>, então</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>que é a <b>área sob o processo em um diagrama T–s</b>, com <i>T</i> em kelvins medida a partir do zero. Um diagrama P–v mostra o trabalho como uma área; um diagrama T–s mostra o calor.</p>
      <p>Dois processos ficam especialmente simples nele:</p>
      <ul><li>um processo <b>isotérmico</b> é uma reta horizontal, e seu calor é <i>T</i>Δ<i>s</i>;</li><li>um processo adiabático reversível não troca calor e não gera entropia, então <i>s</i> permanece fixo: ele é <b>isentrópico</b>, uma reta vertical.</li></ul>
      <p>Assim, o ciclo de Carnot, duas isotermas e duas adiabáticas reversíveis, é um retângulo. A área sob o lado superior é <i>q</i><sub>H</sub>, a área sob o lado inferior é <i>q</i><sub>L</sub>, e o próprio retângulo é o trabalho líquido.</p>
      <p><b>Exemplo.</b> O ciclo de Carnot do capítulo 5, ar entre ${M.CT.TH} K e ${M.CT.TL} K com o volume dobrando em cada isoterma: Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>e η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%: a eficiência de Carnot, lida diretamente na figura.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "O ciclo de Carnot em T–s",
  },
  {
    kicker: '6.4', title: "Variação de entropia de gases, líquidos e sólidos", sub: "a partir das relações T ds",
    body: `
      <p class="lede">Ponha δ<i>Q</i> = <i>T</i> d<i>S</i> e δ<i>W</i> = <i>P</i> d<i>V</i> na primeira lei para um processo reversível, por unidade de massa, e você obtém as <b>equações de Gibbs</b>, as relações <i>T</i> d<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>Elas relacionam apenas propriedades, então valem para todo processo. Para um <b>gás ideal</b>, substitua d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> e <i>v</i> = <i>RT</i>/<i>P</i> e integre com calores específicos constantes:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>Exemplo.</b> O ar vai de ${M.GS.T1} K, ${M.GS.P1} kPa a ${M.GS.T2} K, ${M.GS.P2} kPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>A figura segue um caminho, aquecendo a pressão constante e depois comprimindo a temperatura constante, mas qualquer caminho entre os mesmos estados dá a mesma resposta.</p>
      <p>Um <b>líquido ou sólido</b> é quase incompressível, então d<i>v</i> ≈ 0 e d<i>u</i> = <i>c</i> d<i>T</i>: Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>). Aquecendo água de ${M.LIQ.T1} °C a ${M.LIQ.T2} °C: Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K). Sempre em kelvins.</p>
      <p>Para o vapor e os refrigerantes, leia <i>s</i> nas tabelas, como <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> dentro da campânula.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "Mesmos estados, mesmo Δs",
  },
  {
    kicker: '6.5', title: "Processos isentrópicos", sub: "reversíveis e adiabáticos",
    body: `
      <p class="lede">Um processo sem transferência de calor e sem irreversibilidades mantém a entropia fixa: <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>. Turbinas, compressores e bocais bem isolados chegam perto disso, de modo que o <b>processo isentrópico</b> é o ideal com o qual eles são comparados.</p>
      <p>Para um gás ideal com calores específicos constantes, faça Δ<i>s</i> = 0 nas relações de 6.4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>o mesmo <i>Pv</i><sup><i>k</i></sup> = constante do processo politrópico do capítulo 3 com <i>n</i> = <i>k</i>.</p>
      <p><b>Exemplo.</b> O ar entra em um compressor a ${M.IS.P1} kPa e ${M.IS.T1} K e sai a ${M.IS.P2} kPa. Se a compressão é isentrópica,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>Comprimir eleva a temperatura em ${f(M.IS_T2 - M.IS.T1, 0)} K sem que nenhum calor entre: o trabalho realizado sobre o gás aparece como energia interna. Como um compressor de regime permanente (desprezando as variações de energia cinética e potencial), o trabalho é</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Uma compressão isotérmica, resfriada ao longo do caminho, exigiria menos: mantido a ${M.IS.T1} K, o gás permanece mais denso e custa menos trabalho empurrá-lo. É por isso que os grandes compressores usam resfriadores intermediários.</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "Compressão isentrópica",
  },
  {
    kicker: '6.6', title: "Eficiências isentrópicas", sub: "o quanto um dispositivo real se aproxima do ideal",
    body: `
      <p class="lede">Um compressor ou turbina real é adiabático, mas não reversível: o atrito e a mistura geram entropia, de modo que o estado de saída fica à direita do ideal no diagrama T–s. Sua <b>eficiência isentrópica</b> o compara com um dispositivo isentrópico entre o mesmo estado de entrada e a mesma pressão de saída:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>Um compressor precisa de <i>mais</i> trabalho que o ideal; uma turbina fornece <i>menos</i>; um bocal dá menos energia cinética na saída. Cada razão é escrita de modo a ser menor que 1.</p>
      <p><b>Exemplo.</b> O compressor de 6.5 tem η<sub>C</sub> = ${M.EFF.eta}. Então</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Os ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg extras acabam aquecendo o ar: ele sai ${f(M.EFF_T2 - M.IS_T2, 1)} K mais quente que o ideal. Sua entropia aumenta</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>que, sem transferência de calor, é toda entropia gerada. O caminho real é desenhado tracejado: ele não é uma sequência de estados de equilíbrio, então só suas extremidades são conhecidas.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "Compressores ideal e real",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `Um bloco grande o bastante para que, ao perder ${X.Q} kJ, sua temperatura fique em ${X.TH} K. O calor que sai a ${X.TH} K leva consigo a entropia Q/T.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `Um bloco a ${X.TL} K. O mesmo calor chegando a uma temperatura menor traz mais entropia.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "A barra entre eles conduz o calor através de uma diferença de temperatura de 500 K. Essa diferença é a irreversibilidade: a entropia é gerada na barra.", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "O calor transferido até agora.", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "A variação de entropia de cada bloco, Q/T. O bloco frio ganha mais do que o quente perde.", facts: s => [["ΔS quente", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["ΔS frio", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "Entropia gerada: a variação total dos dois blocos juntos, um sistema isolado. Positiva, como a segunda lei exige.", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "Uma panela aberta à pressão atmosférica. Enquanto a água ferve, sua temperatura permanece na temperatura de saturação.", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg de água passando de líquido a vapor a temperatura e pressão constantes.", facts: s => [["título x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "O calor fornecido, todo a uma só temperatura: Δs = q/T.", facts: s => [["q até agora", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "A campânula de saturação da água em um diagrama T–s. À esquerda dela está o líquido comprimido, à direita o vapor superaquecido, dentro dela uma mistura.", facts: () => [["ponto crítico", "647.1 K, s = 4.407"]] },
  boilLine: { text: "Ebulição a 1 atm: uma reta horizontal atravessando a campânula, do líquido saturado ao vapor saturado.", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "A área sob o caminho, T vezes Δs, é o calor fornecido em um processo reversível.", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} de ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "O estado atual, na reta a 99.97 °C.", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "A área sob o lado inferior: o calor rejeitado ao reservatório frio.", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "A área dentro do retângulo: calor fornecido menos calor rejeitado, o trabalho líquido do ciclo.", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "O ciclo de Carnot em T–s: isotermas horizontais, isentrópicas verticais. O calor só cruza nos lados horizontais.", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "O estado atual, percorrendo o sentido horário: um ciclo de potência.", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "Um quilograma de ar, tratado como um gás ideal com calores específicos constantes.", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "Primeiro o gás é aquecido a pressão constante, depois comprimido mantido a temperatura constante.", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "aquecimento a 100 kPa" : "compressão a 500 K"]] },
  isobars: { text: "Linhas de pressão constante em T–s. À mesma temperatura, a pressão maior tem entropia menor.", facts: () => [["diferença a T fixa", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "O aquecimento adiciona entropia; comprimir a temperatura constante (com resfriamento) remove parte dela. A variação líquida é a mesma por qualquer caminho.", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "O estado atual no diagrama T–s.", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "Ar comprimido sem transferência de calor e sem atrito: sua entropia permanece fixa enquanto a temperatura sobe.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "Um êmbolo sem atrito, movido lentamente.", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "Isolamento: nenhum calor cruza, então o processo é adiabático.", facts: () => [['Q', '0']] },
  isentrope: { text: "Temperatura em função da pressão na compressão isentrópica do ar: T cresce como P^0.286.", facts: () => [["T₂ a 800 kPa", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "O mesmo aumento de pressão a temperatura constante, o que exige resfriamento ao longo do caminho.", facts: () => [['T', "300 K"]] },
  inow: { text: "O estado atual.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "As pressões de entrada e de saída. Os dois compressores partem do estado 1 e terminam na isobárica de 800 kPa.", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "O compressor isentrópico: reto para cima no diagrama T–s.", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "O compressor real, com η_C = 0.85: termina mais quente e com mais entropia. Tracejado, porque os estados entre as extremidades não são estados de equilíbrio.", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "Trabalho por quilograma: ideal e real. A razão entre eles é a eficiência isentrópica.", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Sistemas eletrônicos", sub: "perceber, decidir, agir",
    body: `
<p class="lede">Uma luz noturna, um termostato, um celular e um robô aspirador fazem as mesmas três coisas: percebem algo, decidem o que fazer e agem.</p>
<p>Este capítulo trata os produtos eletrônicos como <b>sistemas</b> de entrada, processo e saída, com ou sem <b>realimentação</b>. Ele constrói as entradas a partir de <b>sensores</b> em <b>divisores de tensão</b>, liga cargas com <b>transistores</b>, toma decisões com <b>portas lógicas</b> e <b>microcontroladores</b> (com suas entradas <b>ADC</b> e saídas <b>PWM</b>), aciona <b>atuadores</b> (com o resistor de que todo LED precisa) e alimenta tudo com <b>baterias</b>.</p>
<p>Termina projetando um controlador de malha fechada para o ventilador de uma estufa.</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "Entrada, processo, saída",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Sistemas e controle", sub: "entrada, processo, saída; malha aberta e fechada",
    body: `
<p class="lede">Um <b>sistema</b> é desenhado em blocos: uma <b>entrada</b> (um sensor ou uma chave) transforma uma mudança no mundo em um sinal elétrico; um <b>processo</b> decide o que fazer; uma <b>saída</b> (um atuador) age sobre o mundo.</p>
${tbl(['control', "como funciona", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
<p>Uma torradeira em <b>malha aberta</b> aquece por um tempo fixo, seja qual for o estado do pão: simples e barata, mas não consegue se corrigir. Um termostato em <b>malha fechada</b> mede o ambiente e liga o aquecedor para mantê-lo na temperatura definida: a saída é <b>realimentada</b> na entrada.</p>
<p>As malhas fechadas custam mais (um sensor, mais processamento), mas lidam com perturbações, como uma porta deixada aberta. Na figura, o sinal percorre primeiro uma vez os blocos (malha aberta) e depois volta a percorrê-los pelo caminho de realimentação (malha fechada).</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "Laço aberto, depois laço fechado",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Divisores de tensão", sub: "transformando uma resistência em tensão",
    body: `
<p class="lede">A maioria dos sensores muda a sua <b>resistência</b>, mas um circuito de processamento precisa de uma <b>tensão</b> que varie. Dois resistores em série ligados a uma fonte dividem a tensão dela na proporção das suas resistências: é um <b>divisor de tensão</b>.</p>
<div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
<p>em que <i>V</i><sub>out</sub> é medida sobre <i>R</i><sub>2</sub>, o resistor de baixo. Com uma fonte de ${D.vin} V, <i>R</i><sub>1</sub> = ${D.r1} kΩ e <i>R</i><sub>2</sub> = ${D.r2} kΩ:</p>
<div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
<p>Na figura, <i>R</i><sub>2</sub> é um resistor variável que varre de ${M.DIV_R2[0]} a ${M.DIV_R2[1]} kΩ. Quanto maior ele é em comparação com <i>R</i><sub>1</sub>, maior é a sua parte da tensão da fonte: <i>V</i><sub>out</sub> sobe de ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V para ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V. Quando os dois são iguais, <i>V</i><sub>out</sub> é metade da tensão da fonte.</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "Um divisor de tensão e sua saída",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Sensores", sub: "LDRs, termistores e chaves",
    body: `
<p class="lede">Ponha um sensor em um divisor de tensão e a sua tensão de saída acompanha o mundo.</p>
<p>Um <b>resistor dependente de luz</b> (LDR) cai de cerca de ${L.dark} kΩ no escuro para cerca de ${L.bright} kΩ sob luz forte. Com o LDR embaixo, sob um resistor de ${L.rf} kΩ, em uma fonte de ${L.vin} V:</p>
<div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
<p>então <i>V</i><sub>out</sub> é alta no escuro: a entrada de uma luz noturna. Troque os dois de lugar e ela fica alta com luz.</p>
<p>A resistência de um <b>termistor NTC</b> cai à medida que ele esquenta: ${N.r25} kΩ a 25 °C, ${f(M.ntcR(50), 2)} kΩ a 50 °C. Colocado em cima, sobre um resistor de ${N.rf} kΩ, <i>V</i><sub>out</sub> sobe com a temperatura, de ${f(M.ntcV(25), 2)} V a ${f(M.ntcV(50), 2)} V: a entrada de um alarme de incêndio ou de um controlador de ventilador.</p>
${tbl(['switch', "como é acionada"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
<p>As chaves dão apenas dois estados, ligado e desligado: entradas digitais. Os divisores dão uma faixa contínua: entradas analógicas.</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "Um LDR em um divisor de tensão",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Transistores como chaves", sub: "uma corrente pequena controlando uma grande",
    body: `
<p class="lede">O divisor de tensão de um sensor só consegue fornecer uma corrente minúscula, pouca demais para acender uma lâmpada ou girar um motor. Um <b>transistor</b> usa essa corrente minúscula para ligar uma maior.</p>
<p>Em um <b>transistor bipolar NPN</b>, a corrente que entra na <b>base</b> (B) deixa passar uma corrente até <i>h</i><sub>FE</sub> vezes maior do <b>coletor</b> (C) para o <b>emissor</b> (E). Abaixo de cerca de ${Tr.vbe} V na base, não passa corrente de base e o transistor está desligado.</p>
<p>Aqui, uma fonte de ${Tr.vs} V alimenta um LED vermelho (${Tr.vf} V) por um resistor de ${Tr.rl} Ω. Totalmente ligado (restando cerca de ${Tr.vce} V sobre o transistor), o LED consome</p>
<div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
<p>Com <i>h</i><sub>FE</sub> = ${Tr.hfe}, isso exige uma corrente de base de ${f(Tr.ibNeed, 3)} mA, que, por um resistor de base de ${Tr.rb} kΩ, exige</p>
<div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
<p>Acima disso, o transistor está <b>saturado</b>: uma chave fechada. Os ${f(L.vDark, 2)} V do divisor do LDR no escuro são mais que suficientes. Um <b>MOSFET</b> faz o mesmo trabalho comandado só pela tensão, com quase nenhuma corrente de entrada, e serve a cargas grandes, como os motores.</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "Um transistor acionando um LED",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Portas lógicas", sub: "decisões a partir de 1s e 0s",
    body: `
<p class="lede">Os sinais digitais têm dois estados: <b>1</b> (alto, ligado) e <b>0</b> (baixo, desligado). As <b>portas lógicas</b> os combinam. Uma <b>tabela-verdade</b> lista a saída para cada combinação de entradas.</p>
${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
<p>A <b>AND</b> dá 1 só se as duas entradas forem 1; a <b>OR</b>, se qualquer uma for; a <b>NOT</b> inverte. <b>NAND</b> e <b>NOR</b> são AND e OR seguidas de NOT; a <b>XOR</b> dá 1 se as entradas forem diferentes.</p>
<p>As portas são combinadas para tomar uma decisão. A luz interna de um carro acende se a porta do motorista OU a do passageiro estiver aberta; uma prensa só funciona se a proteção estiver fechada E o botão for apertado; um alarme soa se (a porta estiver aberta OU uma janela estiver quebrada) E o alarme estiver armado. Qualquer lógica pode ser construída só com portas NAND, e é assim que os chips são feitos.</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "Portas AND, OR e NOT",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Microcontroladores", sub: "processos programáveis; ADC e PWM",
    body: `
<p class="lede">Um <b>microcontrolador</b> é um pequeno computador em um só chip, com processador, memória e pinos de entrada/saída. O seu comportamento é um programa, então um chip barato substitui uma placa de portas, e um projeto muda reescrevendo o código.</p>
<p>Um <b>conversor analógico-digital</b> (ADC) lê uma tensão como um número. Um ADC de ${A.bits} bits com referência de ${A.vref} V divide de 0 a ${A.vref} V em 2<sup>${A.bits}</sup> = ${A.levels} níveis, cerca de ${f(A.step, 2)} mV cada. Os ${f(A.vin, 2)} V do divisor são lidos como</p>
<div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
<p>As saídas de um microcontrolador são digitais, ligadas ou desligadas. Para diminuir o brilho de um LED ou reduzir a velocidade de um motor, ele usa a <b>modulação por largura de pulso</b> (PWM): liga e desliga a saída muito depressa e varia o <b>ciclo de trabalho</b> (duty cycle), a fração de cada período em que ela fica ligada. A ${P.f} Hz, cada período dura ${P.period} ms; um ciclo de trabalho de ${r0(P.duty * 100)}% fica ligado por ${P.on} ms de cada um, uma média de</p>
<div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
<p>O LED pisca depressa demais para ser visto, então parece mais fraco; a inércia de um motor suaviza os pulsos em uma velocidade menor. Pouca potência é desperdiçada, porque a chave está sempre totalmente ligada ou totalmente desligada.</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM: ciclo de trabalho e tensão média",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Atuadores", sub: "motores, servos e LEDs",
    body: `
${tbl(['actuator', "o que faz"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
<p>Um <b>LED</b> precisa de um <b>resistor em série</b>: depois que a sua tensão direta é atingida, a corrente sobe abruptamente e ele queima. O resistor fica com o resto da tensão da fonte e define a corrente. Para um LED vermelho (${Le.vf} V) funcionar a ${Le.i} mA com ${Le.vs} V:</p>
<div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
<p>Os resistores vêm em valores preferenciais (a série E12), então escolha o próximo valor acima, ${Le.e12} Ω, que mantém a corrente com folga abaixo do máximo: ${f(Le.i2, 1)} mA, e o resistor dissipa <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W, bem para um resistor de ¼ W.</p>
<p>Um <b>servo</b> de hobby mantém o ângulo definido por um pulso enviado a cada 20 ms: na figura, um pulso de ${M.SERVO.min} ms é 0° e de ${M.SERVO.max} ms é ${M.SERVO.deg}°, então ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms o centraliza em ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°. Motores, solenoides e relés puxam correntes grandes e produzem picos de tensão quando são desligados, por isso são acionados por um transistor com um diodo de proteção.</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "Um LED com seu resistor; um servo",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Fontes de energia", sub: "baterias, capacidade e duração",
    body: `
<p class="lede">Os produtos portáteis funcionam com <b>pilhas</b>; uma <b>bateria</b> é um conjunto de várias pilhas. Pilhas em <b>série</b> somam as suas tensões; pilhas em <b>paralelo</b> mantêm a tensão e somam as capacidades.</p>
${tbl(['cell', 'voltage', 'type', "capacidade típica (mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
<p>Quatro pilhas AA de ${Pk.v} V em série dão ${Pk.n} × ${Pk.v} = ${Pk.V} V, ainda com ${Pk.mah} mAh. A <b>capacidade</b> em mAh é corrente × tempo, então um aparelho que consome ${Pk.i} mA funciona por</p>
<div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
<p>(menos, na prática: a capacidade cai com correntes altas e com o frio). A energia armazenada é ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh.</p>
<p>Escolher uma fonte pesa a tensão, a capacidade, o tamanho e a massa, o custo, se é recarregável, a segurança (as células de íons de lítio precisam de circuitos de proteção) e o descarte. A rede elétrica por um adaptador serve a produtos fixos; células solares com uma bateria recarregável servem aos de uso externo.</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "Células em série, e uma bateria descarregando",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Escolhendo um sistema eletrônico", sub: "um controlador de ventilador de estufa",
    body: `
<p class="lede">Uma estufa não pode superaquecer. Um controlador de malha fechada liga um ventilador quando está quente demais e o desliga de novo quando esfria.</p>
<ul>
<li><b>Entrada</b>: um termistor NTC sobre um resistor de ${N.rf} kΩ, em ${N.vin} V. A ${Fa.on} °C, o termistor vale ${f(Fa.r, 2)} kΩ e <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V.</li>
<li><b>Processo</b>: um microcontrolador o lê com o seu ADC de ${A.bits} bits como ${Fa.adc} e, a ${Fa.off} °C, como ${Fa.adcOff}.</li>
<li><b>Saída</b>: um MOSFET (ou um relé, para um ventilador de rede elétrica) que liga o ventilador.</li>
</ul>
<p>Se o ventilador ligasse e desligasse na mesma temperatura, ele ficaria ligando e desligando sempre que o ar estivesse perto dela. Por isso o programa usa dois limiares, <b>liga a ${Fa.on} °C, desliga a ${Fa.off} °C</b>, uma diferença chamada <b>histerese</b>. A figura mostra a temperatura subindo com o ventilador desligado e descendo com ele ligado, entre as duas linhas.</p>
<p>Escolhe-se um microcontrolador em vez de um circuito fixo com comparador e transistor porque os limiares podem ser mudados no código, ele pode registrar dados ou acrescentar um visor e custa pouco. Um circuito puramente analógico seria mais simples de construir e de certificar. De qualquer modo, o projetista confere a faixa do sensor, a corrente do atuador, a fonte de alimentação e o ambiente do produto (umidade, calor).</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "A temperatura de uma estufa mantida entre dois limiares",
  },
];

export const PLATES = {
  b_input: { text: "A entrada: um sensor ou uma chave transforma uma mudança no mundo em um sinal.", facts: () => [['examples', "LDR, termistor, chave, microfone"]] },
  b_process: { text: "O processo: decide o que a saída deve fazer.", facts: () => [['examples', "um transistor, portas lógicas, um microcontrolador"]] },
  b_output: { text: "A saída: um atuador age sobre o mundo.", facts: () => [['examples', "motor, LED, buzzer, aquecedor"]] },
  signal: { text: "O sinal passando de bloco em bloco.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "Realimentação: a saída é medida e realimentada, para que o sistema possa se corrigir.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "aberto: nenhum" : 'closed']] },
  battery: { text: "A alimentação.", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "Um circuito em série: a mesma corrente passa pelos dois resistores.", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1, o resistor fixo na parte de cima.", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2, um resistor variável na parte de baixo.", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out, sobre R2: V_in × R2 ÷ (R1 + R2).", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "A alimentação.", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "Um resistor fixo na parte de cima do divisor.", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "Um resistor dependente de luz: a sua resistência cai quando a luz aumenta.", facts: s => [["R agora", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "A luz que incide no LDR.", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "V_out sobre o LDR: alta no escuro, baixa com luz.", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "Um transistor NPN: a corrente de base comanda a corrente de coletor.", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "O circuito do coletor: fonte, resistor, LED, transistor.", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "O LED, aceso pela corrente do coletor.", facts: () => [["totalmente ligado", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "A tensão de entrada e o resistor de base.", facts: () => [['R_B', `${Tr.rb} kΩ`], ["totalmente ligado acima de", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `A porta ${n}.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "Um microcontrolador: processador, memória e pinos de entrada/saída em um só chip.", facts: () => [['ADC', `${A.bits} bits, ${A.levels} níveis`]] },
  pled: { text: "Um LED acionado por PWM: o seu brilho acompanha o ciclo de trabalho.", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "O sinal PWM: frequência fixa, ciclo de trabalho variável.", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "A tensão média: ciclo de trabalho × 5 V.", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "Um circuito com LED: fonte, resistor em série, LED.", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "O resistor em série define a corrente do LED.", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["escolhido (E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "Um LED vermelho.", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "Um servo: o seu ângulo é definido pela largura do pulso de controle.", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "A faixa de ângulos do servo.", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "Células AA em série: as tensões se somam.", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "A tensão do conjunto.", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "A carga que sobra enquanto o aparelho puxa uma corrente constante.", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "A temperatura da estufa: subindo com o ventilador desligado, descendo com ele ligado.", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `O ventilador liga a ${Fa.on} °C.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `O ventilador desliga a ${Fa.off} °C.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "O ventilador, a saída do sistema.", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "Uma pérola de termistor NTC: o sensor do sistema.", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};

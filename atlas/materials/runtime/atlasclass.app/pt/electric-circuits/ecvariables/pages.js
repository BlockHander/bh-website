// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Variáveis e elementos de circuito", sub: "carga, corrente, tensão, potência e os componentes que as usam",
    body: `
      <p class="lede">Um circuito é um caminho fechado para a carga. Uma fonte empurra a carga ao longo dele; os outros elementos usam a energia que a carga transporta. A análise de circuitos pede dois números em cada elemento: a <b>tensão</b> sobre ele e a <b>corrente</b> que o atravessa.</p>
      <p>A figura é o menor circuito que existe: uma fonte de ${M.OPEN.V} V e um resistor de ${M.OPEN.R} Ω. A fonte mantém o terminal de cima ${M.OPEN.V} V acima do de baixo. O resistor deixa passar ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b> e transforma ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> em calor.</p>
      <p>Este capítulo monta a linguagem do resto do curso:</p>
      <ul class="rules">
        <li><b>carga e corrente</b>, e em que sentido a corrente é contada;</li>
        <li><b>tensão e potência</b>, e a convenção de sinais que diz se um elemento absorve ou fornece potência;</li>
        <li><b>energia</b>, a integral da potência;</li>
        <li><b>fontes ideais</b>, independentes e dependentes;</li>
        <li><b>resistores</b> e a lei de Ohm;</li>
        <li><b>balanço de potências</b>: em qualquer circuito, as potências somam zero.</li>
      </ul>
      <p>O curso é a primeira disciplina de circuitos de uma graduação em engenharia elétrica ou da computação (muitas vezes chamada Análise de Circuitos ou Circuitos Elétricos I), em geral cursada junto com cálculo e equações diferenciais.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "Uma fonte, um resistor e uma corrente",
  },
  {
    kicker: '1.1', title: "Carga e corrente", sub: "corrente é a taxa com que a carga flui",
    body: `
      <p class="lede">A <b>carga</b> elétrica <i>q</i> é medida em coulombs (C). Um elétron tem carga −<i>e</i>, em que <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C exatamente.</p>
      <p>A <b>corrente</b> é a taxa com que a carga passa por um ponto, em ampères (A): 1 A = 1 C/s.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>Um ampère é 1/<i>e</i> ≈ ${sci(M.PER_AMP)} elétrons por segundo. O fio da esquerda conduz ${M.WIRE_I} A, então cerca de ${sci(M.WIRE_N)} elétrons atravessam a fatia vermelha a cada segundo.</p>
      <p>Em um metal, as cargas em movimento são elétrons, que derivam de − para +. Por convenção, porém, a corrente é contada como o fluxo de carga <b>positiva</b>, no sentido oposto. Toda seta marcada <i>i</i> neste curso é um <b>sentido de referência</b>: se a corrente realmente fluir no outro sentido, <i>i</i> resulta negativa.</p>
      <p>No gráfico, ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC. Sua inclinação é a corrente, ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA. Em <i>t</i> = ${M.T1} s, <i>q</i> = ${f(M.q1(M.T1))} mC e <i>i</i> = ${f(M.i1(M.T1))} mA: a carga continua subindo, mas cada vez mais devagar.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "A carga que passa por um fio e sua taxa",
  },
  {
    kicker: '1.2', title: "Tensão e potência", sub: "a convenção passiva de sinais",
    body: `
      <p class="lede">A <b>tensão</b> é a energia por unidade de carga ganha ou perdida entre dois pontos, em volts (V): 1 V = 1 J/C. Ela é sempre medida <i>sobre</i> um elemento, do terminal + ao terminal −.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p>A <b>potência</b> é a taxa com que a energia é usada, em watts (W): 1 W = 1 J/s = 1 V·A. Se <i>vi</i> é potência absorvida ou fornecida depende de como a seta de referência e o sinal + são colocados, então o curso fixa uma regra.</p>
      <p><b>A convenção passiva de sinais.</b> Quando a corrente de referência entra pelo terminal + do elemento, <i>p</i> = <i>vi</i> é a potência que o elemento <b>absorve</b>. Quando entra pelo terminal −, use <i>p</i> = −<i>vi</i>.</p>
      <ul class="rules">
        <li>Elemento A: a corrente entra por +, então <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>. Positivo: ele absorve potência, como um resistor ou uma bateria carregando.</li>
        <li>Elemento B: a corrente sai por +, então <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>. Potência absorvida negativa é potência <b>fornecida</b>: B está atuando como fonte.</li>
      </ul>
      <p>O mesmo elemento pode fazer qualquer um dos dois. A bateria de um celular absorve potência enquanto carrega e a fornece enquanto o celular funciona: só o sentido da corrente muda.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "Absorvendo e fornecendo",
  },
  {
    kicker: '1.3', title: "Energia", sub: "a área sob a curva de potência",
    body: `
      <p class="lede">Potência é a taxa de energia; energia é a potência acumulada ao longo do tempo.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>À esquerda está a potência consumida por um aquecedor (hipotético): ${M.HI3} kW na primeira hora, ${M.LO3} kW na segunda. A área vermelha sob <i>p</i> é a energia usada; à direita, <i>w</i>(<i>t</i>) sobe com inclinação <i>p</i>:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>As companhias de energia cobram em <b>quilowatts-hora</b>: 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ, então o aquecedor usou ${g(M.MJ3, 1)} MJ. A um preço de US$${M.PRICE3.toFixed(2)}/kWh (hipotético), isso dá US$${(M.W3 * M.PRICE3).toFixed(2)}.</p>
      <p>Quando a potência varia suavemente, integre. Um elemento com <i>v</i> = ${M.V3B} V e <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A absorve ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W e, ao longo de todo o tempo,</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "A potência e a energia que ela soma",
  },
  {
    kicker: '1.4', title: "Fontes ideais", sub: "independentes e dependentes",
    body: `
      <p class="lede">Uma <b>fonte de tensão ideal</b> mantém uma tensão fixa entre seus terminais, seja qual for a corrente que a atravessa. Uma <b>fonte de corrente ideal</b> impõe uma corrente fixa, seja qual for a tensão necessária.</p>
      <p>No gráfico, cada uma é uma reta no plano <i>i</i>–<i>v</i>. A fonte de ${M.VS4} V (vermelha) é horizontal: <i>v</i> = ${M.VS4} V para qualquer <i>i</i>. A fonte de ${M.IS4} A (azul) é vertical. Ligue um resistor de carga <i>R</i> e o circuito fica onde a reta da fonte encontra a reta de carga <i>v</i> = <i>Ri</i>. Quando <i>R</i> muda, o ponto da fonte de tensão desliza ao longo da sua reta (a carga escolhe a corrente) e o ponto da fonte de corrente desliza para cima e para baixo na sua (a carga escolhe a tensão).</p>
      <p>Uma fonte <b>dependente</b> (controlada), desenhada como um losango, é definida por uma tensão <i>v<sub>x</sub></i> ou corrente <i>i<sub>x</sub></i> em outro ponto do circuito. Há quatro tipos:</p>
      <ul class="rules">
        <li>fonte de tensão controlada por tensão: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i> em V/V);</li>
        <li>fonte de tensão controlada por corrente: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i> em Ω);</li>
        <li>fonte de corrente controlada por tensão: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i> em siemens, S = A/V);</li>
        <li>fonte de corrente controlada por corrente: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i> em A/A).</li>
      </ul>
      <p>Fontes dependentes modelam transistores e amplificadores. Um transistor bipolar, por exemplo, se comporta quase como uma fonte de corrente controlada por corrente, com <i>β</i> de cerca de ${M.DEP4.beta} a algumas centenas.</p>
      <p>Duas ligações nunca são permitidas: fontes de tensão ideais de valores diferentes em paralelo e fontes de corrente ideais de valores diferentes em série. Cada uma se contradiria.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "Símbolos das fontes e suas retas",
  },
  {
    kicker: '1.5', title: "Resistência e lei de Ohm", sub: "v = iR",
    body: `
      <p class="lede">Um <b>resistor</b> se opõe à corrente. Em um resistor ideal (linear), a tensão é proporcional à corrente, pela <b>lei de Ohm</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> é dada em ohms (Ω = V/A); a <b>condutância</b> <i>G</i>, em siemens (S). No gráfico, cada resistor é uma reta que passa pela origem com inclinação <i>G</i>: a reta de ${M.RS5[0]} Ω é a mais inclinada e a de ${M.RS5[2]} Ω, a mais plana. A corrente se inverte quando a tensão se inverte.</p>
      <p>Dois casos-limite aparecem o tempo todo: o <b>curto-circuito</b> (<i>R</i> = 0, então <i>v</i> = 0 para qualquer corrente) e o <b>circuito aberto</b> (<i>R</i> = ∞, então <i>i</i> = 0 para qualquer tensão).</p>
      <p>A resistência de um fio cresce com o comprimento <i>L</i> e diminui com a seção transversal <i>A</i>: <i>R</i> = <i>ρL</i>/<i>A</i>. A resistividade do cobre a 20 °C é ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m, então ${M.WIRE5.L} m de fio com ${M.WIRE5.d * 1e3}.0 mm de diâmetro têm</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>A potência que um resistor absorve decorre de <i>p</i> = <i>vi</i>:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>Ela nunca é negativa: um resistor só pode absorver potência, transformando-a em calor.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "As retas i–v de três resistores",
  },
  {
    kicker: '1.6', title: "Balanço de potências", sub: "as potências em um circuito somam zero",
    body: `
      <p class="lede">A energia se conserva, então, a cada instante, a potência fornecida em um circuito é igual à potência absorvida. Com a convenção passiva de sinais, isso vira uma só equação:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>A figura tem uma fonte de ${M.BAL.V} V com resistores de ${M.BAL.R1} Ω e ${M.BAL.R2} Ω. Os dois resistores ligam os mesmos dois <b>nós</b>, o fio de cima e o de baixo, então cada um recebe os ${M.BAL.V} V inteiros:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W;</li>
        <li>a fonte alimenta os dois: ${M.IS6} A saem do seu terminal +. A corrente de referência que entra por + é −${M.IS6} A, então <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>Conferir se as potências somam zero é o teste-padrão de uma análise concluída: um erro de sinal ou uma corrente errada quase sempre quebra o balanço.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "Potência fornecida e absorvida",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "Uma fonte de tensão ideal: o lado maior do círculo é o +. Ela mantém 12 V entre seus terminais.", facts: () => [['v', `${M.OPEN.V} V`], ["i saindo de +", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "A lei de Ohm define a corrente: i = v/R.", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "Os pontos vermelhos são carga positiva indo no sentido em que a corrente é contada: saindo do terminal + da fonte, passando pelo resistor e voltando ao −.", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "A corrente é a quantidade de carga que cruza a fatia vermelha a cada segundo.", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "Cada elétron tem carga −1.602 × 10⁻¹⁹ C e deriva para a extremidade +, contra a corrente convencional.", facts: () => [['charge', '−e']] },
  cuArrow: { text: "Corrente convencional: o sentido em que a carga positiva se moveria. A seta é uma referência; um valor negativo significa o sentido contrário.", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: a carga total que já passou.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "A tangente a q no instante em movimento. Sua inclinação, em mC/s, é igual à corrente em mA.", facts: s => { const t = M.t1(s.c); return [["inclinação de q", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "A corrente de referência entra pelo terminal +: a convenção passiva, então p = vi.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (absorve)`]] },
  pwB: { text: "A corrente de referência sai pelo terminal +, então p = −vi: potência absorvida negativa, o que significa que B fornece.", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (fornece)`]] },
  enP: { text: "A potência do aquecedor: um degrau para baixo depois da primeira hora.", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "A área sob p de 0 a t: a energia usada até agora.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt. Sua inclinação é a potência, mais íngreme enquanto o aquecedor está no máximo.", facts: () => [['total', `${M.W3} kWh`], ["em joules", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "O instante atual nos dois gráficos.", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "Fontes independentes: o valor é fixado pela própria fonte.", facts: () => [["fonte de tensão", `${M.VS4} V`], ["fonte de corrente", `${M.IS4} A`]] },
  srcDep: { text: "Fontes dependentes: o valor delas é um múltiplo de uma tensão ou corrente em outro ponto.", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "v = 6 V para qualquer corrente: a característica da fonte de tensão.", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "i = 2 A para qualquer tensão: a característica da fonte de corrente.", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "A reta de um resistor, v = Ri. O circuito fica onde ela cruza a reta da fonte.", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["com 6 V", `${r(M.VS4 / R)} A`], ["com 2 A", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "A reta mais inclinada: a maior corrente para uma dada tensão.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4: um quarto de ampère para cada volt.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "A reta mais plana: a maior resistência.", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "A fonte fornece a potência que os dois resistores usam.", facts: () => [["i saindo de +", `${M.IS6} A`], ["p (absorvida)", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "12 V sobre 4 Ω.", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "12 V sobre 6 Ω.", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "Cada fio é um nó: tudo o que é ligado por fio ideal está na mesma tensão.", facts: () => [["tensão de nó", `${M.BAL.V} V`]] },
  balBars: { text: "Potência absorvida por cada elemento. A barra da fonte é negativa: ela fornece.", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};

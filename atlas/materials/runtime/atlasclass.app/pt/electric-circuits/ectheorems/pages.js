// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Teoremas de circuitos", sub: "superposição, Thévenin, Norton e máxima transferência de potência",
    body: `
      <p class="lede">Muitas vezes só uma parte do circuito importa: a carga na ponta dele, o aparelho ligado a ele. Os teoremas de circuitos permitem trocar todo o resto por algo bem mais simples que se comporta do mesmo jeito nos terminais.</p>
      <p>À esquerda, uma fonte de ${TH.Vs} V e três resistores alimentam uma carga pelos terminais a e b. À direita, uma fonte de ${g(M.VTH)} V atrás de um único resistor de ${g(M.RTH)} Ω. Ligue a mesma carga de ${M.RL_EX} Ω a qualquer um dos dois e ela recebe a mesma corrente de ${g(M.iLoad(M.RL_EX))} A: vistos dos terminais, os dois são indistinguíveis. O da direita é o <b>equivalente de Thévenin</b> do da esquerda.</p>
      <p>Tudo isso se apoia na <b>linearidade</b>. Um circuito feito de resistores, fontes dependentes lineares e fontes independentes tem saídas lineares em relação às suas fontes, e isso dá:</p>
      <ul class="rules">
        <li><b>superposição</b>: ache o efeito de cada fonte sozinha e some;</li>
        <li><b>transformação de fontes</b>: troque uma fonte de tensão com resistor em série por uma fonte de corrente com resistor em paralelo;</li>
        <li><b>teoremas de Thévenin</b> e de <b>Norton</b>: qualquer rede linear de dois terminais equivale a uma fonte e um resistor;</li>
        <li><b>máxima transferência de potência</b>: a carga que recebe mais potência de uma rede.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "Uma rede e seu equivalente",
  },
  {
    kicker: '4.1', title: "Superposição", sub: "uma fonte de cada vez",
    body: `
      <p class="lede">Em um circuito linear, qualquer tensão ou corrente é a soma das contribuições de cada fonte independente agindo sozinha.</p>
      <p>Para deixar uma fonte agir sozinha, <b>desligue</b> as outras: uma fonte de tensão ajustada a 0 V é um <b>curto-circuito</b>; uma fonte de corrente ajustada a 0 A é um <b>circuito aberto</b>. Fontes dependentes nunca são desligadas; elas ficam, controladas pelo que quer que as controle.</p>
      <p>O circuito tem uma fonte de ${SP.Vs} V e uma de ${SP.Is} A. Para a tensão <i>v</i> sobre ${SP.R2} Ω:</p>
      <ul class="rules">
        <li>${SP.Vs} V sozinha (a fonte de ${SP.Is} A aberta): um divisor, <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>${SP.Is} A sozinha (a fonte de ${SP.Vs} V em curto): ${SP.Is} A em ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω, então <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>juntas: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>.</li>
      </ul>
      <p>Confira pela análise nodal: ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} dá <i>v</i> = ${g(M.V_BOTH)} V.</p>
      <p><b>A potência não se superpõe.</b> Ela varia com o quadrado da tensão ou da corrente. O resistor de ${SP.R2} Ω absorve ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W, e não ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W. Some primeiro as tensões ou as correntes e só depois calcule a potência.</p>
      <p>A superposição vale a pena quando as fontes são de tipos diferentes: uma polarização CC mais um pequeno sinal em um amplificador, ou fontes em frequências diferentes (Capítulo 8).</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "Cada fonte sozinha e depois as duas",
  },
  {
    kicker: '4.2', title: "Transformação de fontes", sub: "fonte de tensão em série ⇄ fonte de corrente em paralelo",
    body: `
      <p class="lede">Uma fonte de tensão <i>v<sub>s</sub></i> em série com um resistor <i>R</i> pode ser trocada por uma fonte de corrente <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> em paralelo com o mesmo <i>R</i>, e vice-versa. Quem está do lado de fora não percebe a diferença.</p>
      <p>Por quê: ligue uma carga qualquer <i>R<sub>L</sub></i>. À esquerda, a tensão na carga é a de um divisor, ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}. À direita, é ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}, a mesma coisa. Na figura, ${ST.Vs} V atrás de ${ST.R} Ω viram ${g(M.ST_I)} A ao lado de ${ST.R} Ω; com <i>R<sub>L</sub></i> = 3 Ω, as duas dão ${g(M.vLoadV(3))} V.</p>
      <p>Pontos de atenção:</p>
      <ul class="rules">
        <li>a seta da fonte de corrente aponta para o terminal + da fonte de tensão;</li>
        <li>a equivalência vale para o que está do lado de fora; por dentro, as duas dissipam potências diferentes (sem nada ligado, o circuito da esquerda não dissipa nada e o da direita dissipa ${g(M.ST_I ** 2 * ST.R)} W no resistor);</li>
        <li>uma fonte ideal sem resistor (<i>R</i> = 0 ou ∞) não pode ser transformada.</li>
      </ul>
      <p>Transformações repetidas podem reduzir uma escada de fontes e resistores a uma só fonte, muitas vezes mais rápido que escrever equações de nós.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "Duas fontes equivalentes",
  },
  {
    kicker: '4.3', title: "Teorema de Thévenin", sub: "toda rede linear é uma fonte atrás de um resistor",
    body: `
      <p class="lede">Vista de dois terminais, qualquer rede linear equivale a uma fonte de tensão <i>V</i><sub>Th</sub> em série com um resistor <i>R</i><sub>Th</sub> (Léon Charles Thévenin, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> é a <b>tensão de circuito aberto</b> nos terminais. Sem nada ligado, não passa corrente no resistor de ${TH.R3} Ω, então <i>V</i><sub>Th</sub> é a tensão do divisor: ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b> é a resistência vista nos terminais com todas as fontes independentes desligadas. Ponha a fonte de ${TH.Vs} V em curto: ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>.</li>
      </ul>
      <p>Uma terceira medida amarra as duas: ao pôr os terminais em curto, passa uma <b>corrente de curto-circuito</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A, então <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω. Quaisquer duas das três dão a terceira.</p>
      <p>O gráfico mostra por que uma fonte e um resistor bastam. Seja qual for a carga ligada, a tensão e a corrente nos terminais ficam sobre uma única reta, ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)}, do ponto de circuito aberto ao ponto de curto-circuito. Uma rede linear só pode produzir uma reta, e uma reta tem dois números: o intercepto (<i>V</i><sub>Th</sub>) e a inclinação (−<i>R</i><sub>Th</sub>). A carga define o ponto de operação, onde sua própria reta <i>v</i> = <i>R<sub>L</sub>i</i> cruza.</p>
      <p>Com a carga de ${M.RL_EX} Ω: <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A, sem resolver a rede de novo.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "Uma rede e sua reta de terminal",
  },
  {
    kicker: '4.4', title: "Teorema de Norton", sub: "ou uma fonte de corrente ao lado de um resistor",
    body: `
      <p class="lede">A mesma rede também é uma fonte de corrente <i>i</i><sub>N</sub> em paralelo com um resistor <i>R</i><sub>N</sub> (Edward Norton, 1926). É a transformação de fontes do equivalente de Thévenin:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>A corrente de Norton é a que passa por um curto nos terminais. Na figura, um curto em cada forma conduz ${g(M.ISC)} A. Na forma de Thévenin, ela é limitada pelo resistor em série; na forma de Norton, o curto leva toda a corrente da fonte, e nenhuma passa pelo resistor de ${g(M.RTH)} Ω ao lado.</p>
      <p>Qual usar é questão de conveniência. Thévenin combina com cargas em série e com o raciocínio de fonte de tensão (uma bateria, a saída de um amplificador); Norton combina com cargas em paralelo e com o raciocínio de fonte de corrente (o coletor de um transistor, um fotodiodo).</p>
      <p>Para achar qualquer um deles, use as duas grandezas entre <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub> e <i>R</i><sub>Th</sub> que forem mais fáceis. Desligar as fontes só funciona quando todas são independentes; a próxima página trata das dependentes.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "As formas de Thévenin e de Norton",
  },
  {
    kicker: '4.5', title: "Equivalentes com fontes dependentes", sub: "o método da fonte de teste",
    body: `
      <p class="lede">Uma fonte dependente não pode ser desligada, porque seu valor está ligado ao resto do circuito. Para achar <i>R</i><sub>Th</sub>, desligue só as fontes independentes, depois aplique nos terminais uma <b>fonte de teste</b> e meça a resposta:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>A rede da figura é um resistor de ${DS.R} Ω com uma fonte de corrente controlada por corrente ao lado, que devolve ${DS.beta}<i>i<sub>x</sub></i> ao terminal a. Aplique <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>o resistor recebe <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>a fonte dependente já fornece sozinha ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A dessa corrente;</li>
        <li>a fonte de teste fornece o resto: <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>O resistor de ${DS.R} Ω parece ter ${g(M.DS_RTH)} Ω visto de fora: a fonte dependente faz metade do trabalho. A realimentação por fontes dependentes pode fazer uma resistência parecer maior, menor ou até negativa, e é assim que os amplificadores moldam as impedâncias que apresentam. Sem fontes independentes por dentro, <i>V</i><sub>Th</sub> = 0.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "Uma fonte de teste em uma rede dependente",
  },
  {
    kicker: '4.6', title: "Máxima transferência de potência", sub: "a carga que recebe mais",
    body: `
      <p class="lede">Uma rede com equivalente de Thévenin <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub> entrega a uma carga <i>R<sub>L</sub></i></p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>Uma carga minúscula recebe muita corrente, mas pouca tensão; uma carga enorme, muita tensão, mas pouca corrente. Entre as duas há um pico. Fazer <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 dá</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>Para a rede deste capítulo, a carga que recebe mais é de <b>${g(M.RTH)} Ω</b>, e ela recebe ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>. Dos dois lados a potência cai: ${g(M.pLoad(2), 2)} W em 2 Ω, ${g(M.pLoad(32), 2)} W em 32 Ω.</p>
      <p>No pico, a carga e <i>R</i><sub>Th</sub> têm a mesma corrente e a mesma resistência, então recebem a mesma potência: só <b>metade</b> da potência da fonte chega à carga. O casamento é o certo onde o sinal é fraco e cada microwatt conta (uma antena e seu receptor, um estágio de áudio); é o errado para o fornecimento de energia. Uma rede elétrica faz suas cargas operarem com resistência bem maior que a da fonte, para que a maior parte da potência chegue (rendimento <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>), ${g(100 * M.eff(32), 1)}% em 32 Ω aqui).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "Potência na carga em função da resistência da carga",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "A rede: uma fonte e três resistores. Só os terminais a e b são acessíveis.", facts: () => [["v em circuito aberto", `${g(M.VTH)} V`], ["i em curto-circuito", `${g(M.ISC)} A`]] },
  opThev: { text: "Uma fonte e um resistor, com o mesmo comportamento nos terminais.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "A mesma carga em cada um: passa a mesma corrente.", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "As duas fontes agindo.", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "A fonte de tensão sozinha: a fonte de corrente é um circuito aberto.", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "A fonte de corrente sozinha: a fonte de tensão é um curto-circuito.", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "Uma fonte de tensão atrás de um resistor em série.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "A fonte transformada: v_s/R ao lado do mesmo R.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "A tensão na carga é idêntica dos dois lados para todo R_L.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "A rede a substituir.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "A carga, variando de 0.6 a 60 Ω.", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "Todo par (i, v) dos terminais está sobre esta reta. O intercepto é V_Th e a inclinação, −R_Th.", facts: () => [["v em i = 0", `${g(M.VTH)} V`], ["i em v = 0", `${g(M.ISC)} A`]] },
  thOp: { text: "A reta de carga encontra a reta de terminal aqui.", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "A forma de Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "A forma de Norton: a fonte de corrente é igual à corrente de curto-circuito.", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "Um curto nos terminais conduz a mesma corrente nas duas formas.", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "Um resistor e uma fonte de corrente controlada por corrente, sem fontes independentes.", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "Uma fonte de teste de 1 V: a corrente que ela fornece dá R_Th.", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "A corrente de controle, pelo resistor.", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "A rede, reduzida ao seu equivalente de Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "A resistência da carga, variando.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L contra R_L: pequena nos dois lados, com um pico onde a carga se iguala a R_Th.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "O máximo: R_L = R_Th, e metade da potência se perde dentro da fonte.", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};

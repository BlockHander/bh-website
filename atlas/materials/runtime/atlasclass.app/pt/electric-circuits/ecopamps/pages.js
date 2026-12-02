// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Amplificadores operacionais", sub: "o amp op ideal e os circuitos construídos com ele",
    body: `
      <p class="lede">Um amplificador operacional é um chip com duas entradas e uma saída que amplifica a <i>diferença</i> entre suas entradas por um fator enorme. Sozinho, isso é quase inútil. Envolvido por alguns resistores que realimentam parte da saída na entrada, ele se torna um amplificador cujo ganho é definido apenas pelos resistores.</p>
      <p>A figura é o exemplo mais comum, um <b>amplificador inversor</b>: com um resistor de ${INV.Rs} kΩ e outro de ${INV.Rf} kΩ, a saída é a entrada multiplicada por ${g(M.G_INV)}, exatamente, qualquer que seja o ganho do próprio chip.</p>
      <p>O nome vem dos computadores analógicos da década de 1940, em que esses amplificadores realizavam <i>operações</i> matemáticas: somar, subtrair, multiplicar por constantes, integrar. O capítulo trata de:</p>
      <ul class="rules">
        <li>o próprio amp op e sua curva de transferência;</li>
        <li>o <b>amp op ideal</b> e as duas regras que facilitam a análise;</li>
        <li>os amplificadores <b>inversor</b>, <b>somador</b>, <b>não inversor</b> e <b>diferencial</b>;</li>
        <li>onde o modelo ideal falha: a <b>saturação</b> e o ganho finito.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "Um amplificador inversor",
  },
  {
    kicker: '5.1', title: "O amp op", sub: "um ganho enorme entre dois limites",
    body: `
      <p class="lede">Um amp op tem uma <b>entrada inversora</b> (−), uma <b>entrada não inversora</b> (+) e uma saída, além de dois terminais de alimentação, aqui ±${M.VCC} V. Dentro de seus limites, a saída é</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>em que <i>A</i>, o <b>ganho de malha aberta</b>, é muito grande: cerca de ${tex.inline(String.raw`2\times10^{5}`)} para um amp op de uso geral. Sua resistência de entrada também é muito grande (de megaohms a teraohms) e sua resistência de saída é pequena (dezenas de ohms).</p>
      <p>A saída não pode ultrapassar as alimentações. O gráfico mostra <i>v<sub>o</sub></i> em função da diferença de entrada <i>v<sub>d</sub></i>, em <b>microvolts</b>. O amp op só é linear enquanto |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV. Fora dessa janela ele <b>satura</b> em um dos limites (amps op reais param um pouco antes dos limites).</p>
      <p>Sessenta microvolts é menos que o ruído da maioria dos circuitos. Usado sozinho (<b>em malha aberta</b>), um amp op simplesmente salta de um limite ao outro: um comparador. Todo circuito linear com amp op usa, portanto, <b>realimentação negativa</b>, um caminho da saída de volta à entrada −, que mantém <i>v<sub>d</sub></i> automaticamente nessa janela minúscula.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "O símbolo e a curva de transferência",
  },
  {
    kicker: '5.2', title: "O amp op ideal", sub: "duas regras",
    body: `
      <p class="lede">O <b>amp op ideal</b> leva tudo aos limites: ganho infinito, resistência de entrada infinita, resistência de saída zero. Duas regras decorrem disso e são quase toda a análise de amps op.</p>
      <ol class="rules">
        <li><b>Nenhuma corrente entra em nenhuma das entradas:</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
        <li><b>Com realimentação negativa, as entradas estão na mesma tensão:</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. A saída faz o que for preciso para isso acontecer. (Uma saída finita com ganho infinito exige <i>v<sub>d</sub></i> = 0.) Esse é o <b>curto virtual</b>: as entradas estão em uma só tensão, embora nenhuma corrente passe entre elas.</li>
      </ol>
      <p>A figura é o circuito de realimentação mais simples, um <b>seguidor de tensão</b>. A saída está ligada à entrada −, então <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>; a fonte alimenta a entrada +, então <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. A regra 2 dá <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>: um ganho de 1.</p>
      <p>Um ganho de 1 parece inútil, mas, pela regra 1, o seguidor <b>não puxa corrente</b> da fonte, enquanto sua saída pode fornecer o que a carga precisar. Ele é um <b>buffer</b> (isolador): copia uma tensão de uma fonte que não pode fornecer corrente (um sensor, um divisor) para uma carga que precisa dela, sem carregar a fonte.</p>
      <p>O método para todo circuito das próximas páginas: aplique a regra 2 para achar as tensões de entrada, aplique a regra 1 com a LKC na entrada − e resolva para <i>v<sub>o</sub></i>.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "Um seguidor de tensão e as duas regras",
  },
  {
    kicker: '5.3', title: "O amplificador inversor", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">A entrada passa por <i>R<sub>s</sub></i> até a entrada −; <i>R<sub>f</sub></i> realimenta a saída nela; a entrada + está aterrada.</p>
      <p>Pela regra 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0: a entrada − é um <b>terra virtual</b> (vermelho), a 0 V sem estar ligada ao terra. Pela regra 1, toda a corrente que passa por <i>R<sub>s</sub></i> continua por <i>R<sub>f</sub></i>. LKC na entrada −:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>Com <i>R<sub>s</sub></i> = ${INV.Rs} kΩ e <i>R<sub>f</sub></i> = ${INV.Rf} kΩ o ganho é <b>${g(M.G_INV)}</b>: uma senoide de ${M.IN_AMP} V na entrada se torna uma senoide de ${g(Math.abs(M.G_INV) * M.IN_AMP)} V na saída, invertida. Qualquer ganho é possível escolhendo dois resistores, e ele não depende do ganho próprio do amp op (desde que seja grande).</p>
      <p>A fonte enxerga uma <b>resistência de entrada</b> de <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ, já que uma ponta de <i>R<sub>s</sub></i> está no terra virtual. Essa é a fraqueza do amplificador inversor: ele carrega sua fonte. A saída, porém, pode alimentar qualquer carga (dentro do limite de corrente do amp op) sem que o ganho mude.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "Ganho −5, definido por dois resistores",
  },
  {
    kicker: '5.4', title: "O amplificador somador", sub: "somando tensões com pesos",
    body: `
      <p class="lede">Dê ao terra virtual vários resistores de entrada. A corrente de cada entrada, <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>, flui para o nó de forma independente (o nó é mantido em 0 V, então as entradas não interagem), e toda ela sai por <i>R<sub>f</sub></i>:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>A figura o usa como um <b>conversor digital-analógico de 3 bits</b>. Cada entrada é um bit, 0 V ou 1 V, por meio de ${SUM.R[0]}, ${SUM.R[1]} e ${SUM.R[2]} kΩ, com <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ, então os pesos são ${M.W.map(w => g(w)).join(', ')}: cada bit conta o dobro do anterior, como no binário.</p>
      <p>Para o código ${bits(M.EX4)} (5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>Oito códigos, oito saídas igualmente espaçadas, ${g(-M.CODES[1])} V uma da outra. Conversores reais usam mais bits (e geralmente uma escada de resistores iguais, mais fácil de fazer com precisão), mas a ideia é esta. Com todos os pesos iguais, o mesmo circuito é um <b>mixer de áudio</b>.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "Um conversor de 3 bits",
  },
  {
    kicker: '5.5', title: "O amplificador não inversor", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">Troque os papéis: a entrada alimenta o terminal + diretamente, e o divisor de realimentação <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i> vai da saída ao terra, com a entrada − no meio dele.</p>
      <p>Pela regra 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Pela regra 1, o divisor não conduz nenhuma outra corrente, então <i>v</i><sub>−</sub> é a saída do divisor:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>Com <i>R<sub>s</sub></i> = ${NON.Rs} kΩ e <i>R<sub>f</sub></i> = ${NON.Rf} kΩ o ganho é <b>${g(M.G_NON)}</b>, e a saída está <b>em fase</b> com a entrada. O ganho é pelo menos 1; com <i>R<sub>f</sub></i> = 0 (ou <i>R<sub>s</sub></i> removido) ele é exatamente 1, o seguidor de tensão de 5.2.</p>
      <p>A grande vantagem sobre o amplificador inversor: a fonte se liga apenas à entrada +, que não puxa corrente, então a <b>resistência de entrada é infinita</b> (na prática, enorme). O amplificador não inversor amplifica uma fonte fraca sem carregá-la.</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "em fase"], ["resistência de entrada", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "Ganho 4, em fase",
  },
  {
    kicker: '5.6', title: "O amplificador diferencial", sub: "amplifica v₂ − v₁, ignora o que elas têm em comum",
    body: `
      <p class="lede">Aplique uma entrada a cada terminal por meio de divisores casados e o amp op amplifica a diferença entre elas. Com <i>R</i><sub>1</sub> no lado −, <i>R</i><sub>2</sub> como sua realimentação, e <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub> o divisor do lado +, a superposição dá</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>Com <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ e <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ, o ganho é ${DIF.R2 / DIF.R1}. Entradas de ${DIF.v1} V e ${DIF.v2} V dão ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>.</p>
      <p>O que as entradas têm em comum, sua tensão de <b>modo comum</b>, é rejeitado: ${g(5)} V nas duas entradas dão ${g(M.DIF_CM)} V na saída. Na figura, as duas entradas azuis sobem e descem juntas enquanto a pequena diferença entre elas oscila; a saída vermelha acompanha apenas a diferença.</p>
      <p>É assim que o pequeno sinal de um sensor é extraído do ruído que ele capta nos dois fios, como em um eletrocardiograma ou uma ponte de extensômetros. A rejeição depende de as razões dos resistores serem casadas; os <b>amplificadores de instrumentação</b> integrados reúnem resistores casados com buffers em cada entrada.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "Um amplificador diferencial",
  },
  {
    kicker: '5.7', title: "Saturação e ganho finito", sub: "onde o modelo ideal termina",
    body: `
      <p class="lede">As regras ideais valem apenas enquanto a saída fica entre os limites de alimentação. Peça ao amplificador de ganho ${g(M.G_INV)} mais que ±${M.VCC} V e ele não consegue entregar: a saída <b>é cortada</b> (clipping), achatando-se nos limites.</p>
      <p>O corte começa quando a amplitude da entrada chega a ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>. Na figura, a entrada cresce além disso e volta; a curva cinza é o que o ganho pede, a vermelha o que o amp op entrega. Uma senoide cortada é rica em harmônicos, que é o som áspero de um amplificador de guitarra saturado.</p>
      <p>O modelo ideal também supõe ganho infinito. Com um ganho de malha aberta <i>A</i> finito, a LKC na entrada − (agora não exatamente 0 V) dá</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>Com um <i>A</i> típico, o erro é de poucas partes por cem mil, menor que a tolerância dos resistores. Essa é a troca da realimentação negativa: abre-se mão do ganho enorme e impreciso do amp op por um menor, definido por componentes passivos precisos. Outros limites (corrente de saída, taxa de variação, ganho caindo em altas frequências) aparecem em cursos de eletrônica.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "Uma saída cortada nos limites de alimentação",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "Um amp op com dois resistores: R_s da entrada, R_f da saída de volta à entrada −.", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "Azul: a entrada. Vermelho: a saída, cinco vezes maior e invertida.", facts: () => [['in', `${M.IN_AMP} V de pico`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V de pico`]] },
  oaSymbol: { text: "O símbolo do amp op. As alimentações costumam ser omitidas dos desenhos, mas definem os limites da saída.", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o em função de v_d. Linear apenas em uma janela de microvolts; plana nos limites além dela.", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "A saída ligada de volta à entrada −: realimentação negativa, ganho 1.", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "Regra 1: as entradas não puxam corrente.", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "Regra 2: com realimentação negativa, as duas entradas ficam na mesma tensão.", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "O amplificador inversor.", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "A entrada −: mantida em 0 V pela realimentação, embora não esteja ligada ao terra.", facts: () => [['v₋', "0 V"], ["resistência de entrada", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "Entrada e saída em função do tempo.", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "Três entradas ponderadas em um só terra virtual.", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "Os bits, contando de 000 a 111. Um ponto cheio é 1 V.", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "A saída para cada código: degraus iguais.", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "O amplificador não inversor.", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "Em fase, quatro vezes maior.", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "O amplificador diferencial, com razões casadas.", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["saída de modo comum", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "Duas entradas à deriva juntas (azul) e a saída (vermelho), que acompanha apenas a diferença entre elas.", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "A saída não pode ultrapassar as tensões de alimentação.", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "Ganho vezes entrada: o que o modelo ideal prevê.", facts: s => [["pico da entrada", `${r(M.amp7(s.c))} V`], ["pedido", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "A saída real: cortada assim que a entrada passa de 2.4 V.", facts: s => { const a = M.amp7(s.c); return [["pico da entrada", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Circuitos de primeira ordem", sub: "capacitores, indutores e a exponencial",
    body: `
      <p class="lede">Resistores respondem instantaneamente: mude a tensão e a corrente muda de imediato. Capacitores e indutores não. Um capacitor armazena energia em um campo elétrico e um indutor em um campo magnético, e a energia armazenada não pode mudar em tempo zero. Assim, quando uma chave é acionada, um circuito que contém um deles leva tempo para se acomodar, e a maneira como se acomoda é sempre a mesma curva: uma exponencial.</p>
      <p>A figura fecha uma chave que liga ${ST.Vs} V, por meio de ${ST.R / 1e3} kΩ, a um capacitor de ${ST.C * 1e6} µF com ${ST.V0} V. A tensão do capacitor sobe em direção a ${ST.Vs} V, rápido no início e depois cada vez mais devagar, e fica a menos de 5% do valor final após ${g(3 * M.TAU_ST)} ms.</p>
      <p>Um circuito com um capacitor ou um indutor (depois de combinar os que podem ser combinados) é descrito por uma equação diferencial de primeira ordem: um <b>circuito de primeira ordem</b>. O capítulo trata de:</p>
      <ul class="rules">
        <li>o <b>capacitor</b> e o <b>indutor</b>, e associações em série e em paralelo;</li>
        <li>a <b>resposta natural</b> de circuitos RC e RL, e a <b>constante de tempo</b>;</li>
        <li>a <b>resposta ao degrau</b>, e um atalho que resolve qualquer circuito de primeira ordem;</li>
        <li>um capacitor alimentado por uma <b>onda quadrada</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Um capacitor carregando por um resistor",
  },
  {
    kicker: '6.1', title: "O capacitor", sub: "i = C dv/dt",
    body: `
      <p class="lede">Um capacitor é formado por dois condutores separados por um isolante. Uma tensão <i>v</i> sobre ele coloca carga +<i>q</i> em uma placa e −<i>q</i> na outra, em proporção: <i>q</i> = <i>Cv</i>. A constante <i>C</i> é a <b>capacitância</b>, em farads (F); os valores práticos vão de picofarads a milifarads.</p>
      <p>A corrente é a taxa com que a carga chega, então derivando <i>q</i> = <i>Cv</i>:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>Na figura, uma fonte aplica a ${CAP.C * 1e6} µF uma tensão que sobe em rampa de 0 a ${CAP.Vp} V em ${CAP.T / 2} ms e volta. Na subida, <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s, então <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA; na descida é −${g(M.CAP_I)} mA. A corrente depende da rapidez com que a tensão <i>varia</i>, não da tensão em si.</p>
      <p>Três consequências:</p>
      <ul class="rules">
        <li>Uma tensão constante significa nenhuma corrente: <b>em CC estacionária, um capacitor é um circuito aberto</b>.</li>
        <li>Um salto repentino de tensão exigiria corrente infinita, então <b>a tensão de um capacitor não pode mudar instantaneamente</b>.</li>
        <li>A energia armazenada é ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}: ${g(M.CAP_W)} µJ a ${CAP.Vp} V. Um capacitor ideal armazena energia e a devolve; nunca dissipa nenhuma.</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "Um capacitor alimentado por uma rampa",
  },
  {
    kicker: '6.2', title: "O indutor", sub: "v = L di/dt",
    body: `
      <p class="lede">Um indutor é uma bobina de fio. A corrente que passa por ele cria um campo magnético, e um campo variável induz uma tensão na bobina (lei de Faraday) que se opõe à variação:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>A constante <i>L</i> é a <b>indutância</b>, em henrys (H); os valores práticos vão de nanohenrys a henrys. Tudo no indutor é o espelho do capacitor, com tensão e corrente trocadas.</p>
      <p>Na figura, uma fonte faz passar por ${IND.L * 1e3} mH uma corrente que sobe em rampa de 0 a ${IND.Ip} A em ${IND.T / 2} ms e volta. Na subida, <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V; na descida, −${g(M.IND_V)} V.</p>
      <ul class="rules">
        <li>Uma corrente constante significa nenhuma tensão: <b>em CC estacionária, um indutor é um curto-circuito</b>.</li>
        <li><b>A corrente de um indutor não pode mudar instantaneamente</b>; isso exigiria tensão infinita. Interrompa de repente o circuito de um indutor e a tensão dispara até que algo faça arco: a faísca na bobina de ignição de um carro e o motivo de os relés terem um diodo sobre as bobinas.</li>
        <li>A energia armazenada é ${tex.inline(String.raw`w = \tfrac12 Li^2`)}: ${g(M.IND_W)} mJ a ${IND.Ip} A.</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["em CC estacionária", "circuito aberto", "curto-circuito"], ["não pode saltar", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "Um indutor alimentado por uma rampa",
  },
  {
    kicker: '6.3', title: "Série e paralelo", sub: "as regras se invertem para capacitores",
    body: `
      <p class="lede">Capacitores em <b>paralelo</b> compartilham uma tensão, então suas cargas se somam: <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. As capacitâncias em paralelo se somam como resistências em série:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p>Capacitores em <b>série</b> são percorridos pela mesma corrente, então guardam a mesma carga, e suas tensões se somam: <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. Os inversos se somam, como resistências em paralelo:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>Dois capacitores em série sempre dão menos que o menor deles. Indutores se combinam como resistores, porque <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> é proporcional a <i>L</i>, assim como <i>v</i> = <i>Ri</i> é proporcional a <i>R</i>:</p>
      ${rows(['', 'series', 'parallel'], [["resistores, indutores", 'add', "os inversos se somam"], ['capacitors', "os inversos se somam", 'add'], [`${PA} e ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} e ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>Com todos os capacitores (ou indutores) combinados em um só, um circuito com resistores, fontes e esse único elemento é de primeira ordem.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "Capacitores em paralelo e em série",
  },
  {
    kicker: '6.4', title: "A resposta natural RC", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">Um capacitor carregado a ${RC.V0} V é ligado em <i>t</i> = 0 a um resistor. Sem fonte, o circuito funciona com a energia armazenada; a maneira como isso acontece é sua <b>resposta natural</b>.</p>
      <p>LKC no nó de cima: a corrente do capacitor mais a corrente do resistor é zero.</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p>A <b>constante de tempo</b> aqui é τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms. Ela tem um significado claro: a cada τ, a tensão é multiplicada por 1/<i>e</i> ≈ 0.368. A inclinação inicial, se continuasse, chegaria a zero exatamente depois de um τ (azul).</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>A exponencial nunca chega a zero, mas após 5τ (${g(M.T4)} ms) ela está abaixo de 1% do valor inicial, e os engenheiros consideram o transitório encerrado.</p>
      <p>A corrente é <i>v</i>/<i>R</i>: ${g(M.iRC(0))} mA no início, decaindo com o mesmo τ. Todos os ${g(M.W_RC)} mJ que o capacitor continha (½<i>CV</i><sub>0</sub>²) terminam como calor no resistor. Um <i>R</i> ou <i>C</i> maior significa um decaimento mais lento.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "Um capacitor descarregando por um resistor",
  },
  {
    kicker: '6.5', title: "A resposta natural RL", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">Um indutor percorrido por ${RL.I0} A é deixado em <i>t</i> = 0 para fazer sua corrente passar por um resistor de ${RL.R} Ω. Sua corrente não pode saltar, então começa em ${RL.I0} A e se extingue.</p>
      <p>LKT na malha: a tensão do indutor mais a do resistor é zero.</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>Aqui τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms. Note a diferença em relação ao RC: uma resistência <b>maior</b> faz o decaimento RL ser <b>mais rápido</b>, porque ela drena a energia do indutor mais depressa para a mesma corrente.</p>
      <p>A tensão do resistor, <i>Ri</i>, começa em ${g(RL.R * RL.I0)} V. A tensão do indutor é o seu negativo: o indutor age como uma fonte, empurrando sua corrente adiante enquanto seu campo colapsa. Os ${g(M.W_RL)} mJ armazenados (½<i>LI</i><sub>0</sub>²) são todos dissipados no resistor.</p>
      <p>Toda resposta natural de um circuito de primeira ordem tem a mesma forma, ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}, com τ = <i>RC</i> ou <i>L</i>/<i>R</i>, em que <i>R</i> é a resistência de Thévenin vista pelo capacitor ou pelo indutor.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "A corrente de um indutor decaindo por um resistor",
  },
  {
    kicker: '6.6', title: "A resposta ao degrau", sub: "início, fim e τ",
    body: `
      <p class="lede">Em <i>t</i> = 0 uma chave liga uma fonte de ${ST.Vs} V, por meio de ${ST.R / 1e3} kΩ, a um capacitor de ${ST.C * 1e6} µF que já tem ${ST.V0} V. A aplicação repentina de uma fonte CC é um <b>degrau</b>, e o resultado é a <b>resposta ao degrau</b>.</p>
      <p>Todo circuito de primeira ordem com fontes CC tem a mesma solução. Encontre três números:</p>
      <ol class="rules">
        <li><b>O início</b>, <i>v</i>(0). A tensão do capacitor não pode saltar: <i>v</i>(0) = ${ST.V0} V.</li>
        <li><b>O fim</b>, <i>v</i>(∞). Muito tempo depois, o capacitor é um circuito aberto, nenhuma corrente flui e <i>v</i>(∞) = ${ST.Vs} V.</li>
        <li><b>A constante de tempo</b>, com as fontes desligadas: τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>A resposta vai do início ao fim, cobrindo 63.2% da diferença a cada τ. A corrente é (${ST.Vs} − <i>v</i>)/<i>R</i>: ${g(M.iST(0))} mA no início, decaindo a zero.</p>
      <p>Quando <i>v</i> chega a 6 V? Resolva ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6: e<sup>−<i>t</i>/τ</sup> = ½, então <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms.</p>
      <p>A mesma receita vale para a corrente de um indutor (seu início não pode saltar; no fim ele é um curto-circuito) e para qualquer tensão ou corrente do circuito, já que todas compartilham o mesmo τ.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "A resposta ao degrau de um circuito RC",
  },
  {
    kicker: '6.7', title: "Uma onda quadrada em um RC", sub: "degrau após degrau",
    body: `
      <p class="lede">Uma onda quadrada é uma sequência de degraus: ${SQ.V} V por um tempo, depois 0 V, depois ${SQ.V} V de novo. Aplique-a a um circuito RC e cada metade é uma resposta ao degrau, começando de onde a anterior parou.</p>
      <p>Aqui cada metade dura ${SQ.half}τ. Isso não é tempo suficiente para terminar (após 2τ só ${g((1 - Math.exp(-2)) * 100, 1)}% da diferença foi coberta), então o capacitor nunca chega a 0 V nem a ${SQ.V} V. Depois dos primeiros ciclos ele se acomoda em uma oscilação estável entre um valor baixo <i>V<sub>L</sub></i> e um alto <i>V<sub>H</sub></i>. Cada metade deve levar de um ao outro:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>Compare o meio período com τ para ler a forma:</p>
      <ul class="rules">
        <li><b>Metades muito mais longas que τ:</b> o capacitor alcança cada nível; a saída é uma onda quadrada com cantos arredondados.</li>
        <li><b>Metades muito mais curtas que τ:</b> o capacitor mal se move antes de a entrada inverter; a saída é um pequeno triângulo em torno da média da entrada, ${SQ.V / 2} V. O circuito suavizou a entrada: um <b>filtro passa-baixas</b>, assunto do Capítulo 9.</li>
      </ul>
      <p>A mesma ideia, uma constante de tempo contra o ritmo da entrada, governa uma chave com debounce, o flash de uma câmera carregando e as bordas de todo sinal digital em uma placa de circuito.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "Um circuito RC alimentado por uma onda quadrada",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "Uma fonte, uma chave, um resistor e um capacitor em uma só malha.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "A tensão do capacitor depois que a chave se fecha: uma aproximação exponencial da tensão da fonte.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "Uma fonte de tensão alimentando um capacitor. Pontos vermelhos: a carga entrando e saindo das placas.", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "Azul: a tensão, um triângulo. Vermelho: a corrente, uma onda quadrada. i acompanha a inclinação de v.", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "Uma fonte de corrente alimentando um indutor.", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "Azul: a corrente, um triângulo. Vermelho: a tensão, uma onda quadrada. v acompanha a inclinação de i.", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "Capacitores em paralelo: as capacitâncias se somam.", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "Capacitores em série: os inversos se somam.", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "Um capacitor carregado ligado a um resistor. Os pontos desaceleram conforme a corrente se extingue.", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "A tensão do capacitor decaindo.", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "Uma constante de tempo: a tensão cai a 1/e do valor inicial, onde a inclinação inicial teria chegado a zero.", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "A corrente de um indutor forçada por um resistor.", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "A corrente do indutor decaindo.", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "Uma fonte CC ligada a um circuito RC.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "O início (a tensão do capacitor um instante antes) e o fim (o capacitor como circuito aberto).", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "A resposta ao degrau: do início ao fim, 63% da diferença restante a cada τ.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "Um circuito RC alimentado por uma onda quadrada.", facts: () => [["meio período", `${SQ.half}τ`]] },
  sqIn: { text: "A entrada: 10 V e 0 V alternadamente.", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "A tensão do capacitor: arcos exponenciais entre dois níveis nos quais ela se estabiliza.", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};

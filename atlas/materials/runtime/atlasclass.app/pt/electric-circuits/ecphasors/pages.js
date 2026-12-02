// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Senoides e fasores", sub: "circuitos CA com números complexos",
    body: `
      <p class="lede">A rede elétrica entrega uma senoide: nos Estados Unidos, ${MAINS.Vrms} V a ${MAINS.f} Hz. Rádios, áudio e a maior parte do processamento de sinais também são construídos com senoides. E um circuito linear alimentado por uma senoide responde, depois que seus transitórios se extinguem, com senoides da mesma frequência em todos os pontos.</p>
      <p>Resolver esse circuito com derivadas é trabalhoso. O truque deste capítulo é tratar cada senoide como a sombra de uma seta girando no plano complexo: um <b>fasor</b>. A figura mostra a tensão da tomada dessa maneira: uma seta de ${g(M.VM, 1)} V de comprimento girando ${MAINS.f} vezes por segundo, cuja parte real (azul) é a tensão em cada instante.</p>
      <p>Com fasores, capacitores e indutores se tornam resistências complexas, derivadas viram multiplicação, e todas as técnicas de CC dos cinco primeiros capítulos funcionam sem mudança. O capítulo trata de:</p>
      <ul class="rules">
        <li><b>senoides</b>, valores <b>eficazes (rms)</b> e <b>fasores</b>;</li>
        <li><b>impedância</b> e análise de circuitos com fasores;</li>
        <li><b>potência</b> CA: média, reativa e aparente, e o <b>fator de potência</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "Um fasor girando e a onda que ele desenha",
  },
  {
    kicker: '8.1', title: "A senoide", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">Uma tensão senoidal é escrita</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>com três números: a <b>amplitude</b> <i>V<sub>m</sub></i> (o pico), a <b>frequência angular</b> ω em rad/s e a <b>fase</b> φ, que desloca a onda no tempo.</p>
      <p>A onda se repete a cada <b>período</b> <i>T</i> = 2π/ω; a <b>frequência</b> <i>f</i> = 1/<i>T</i> é dada em hertz (ciclos por segundo), então ω = 2π<i>f</i>. Para a rede elétrica dos EUA:</p>
      ${rows(['', 'value'], [["frequência <i>f</i>", `${MAINS.f} Hz`], ["frequência angular ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["período <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["amplitude <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>A amplitude não é ${MAINS.Vrms} V. Os ${MAINS.Vrms} V do rótulo são o valor <b>eficaz (rms)</b> (8.2); o pico é √2 vezes maior, ${g(M.VM, 1)} V. A rede de 230 V da Europa tem pico de cerca de 325 V.</p>
      <p>Quando duas senoides têm a mesma frequência, a diferença entre suas fases diz qual vem primeiro. Se <i>v</i> = cos(ω<i>t</i> + 30°) e <i>i</i> = cos(ω<i>t</i> − 20°), <i>v</i> está <b>adiantada</b> em relação a <i>i</i> em 50°: ela atinge cada pico 50° de um ciclo antes. Um seno é um cosseno atrasado em 90°: sen ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "A tensão da tomada",
  },
  {
    kicker: '8.2', title: "Valores eficazes (rms)", sub: "o equivalente em CC",
    body: `
      <p class="lede">Uma senoide tem média zero, então sua média nada diz sobre o quanto ela pode fazer. O que importa para o aquecimento é a <i>potência</i> média, que é proporcional ao <i>quadrado</i> da tensão.</p>
      <p>Ligue a tomada a uma lâmpada de ${M.LAMP} Ω. A potência <i>v</i>²/<i>R</i> (vermelho) oscila entre 0 e ${g(M.P_PEAK, 1)} W duas vezes por ciclo (a luz pisca a ${2 * MAINS.f} Hz, rápido demais para ver). Como cos² tem média ½, a média é exatamente metade do pico: ${g(M.P_LAMP, 1)} W (azul).</p>
      <p>O valor <b>eficaz</b> (raiz do valor quadrático médio, rms) é a tensão CC que entregaria essa mesma potência média: a raiz quadrada da média do quadrado.</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>O √2 vale só para senoides; o valor eficaz de uma onda quadrada é igual ao seu pico. Com valores eficazes, as fórmulas de potência CC valem sem mudança:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>Medidores, etiquetas e tomadas informam valores eficazes, a menos que digam o contrário. A lâmpada puxa ${g(MAINS.Vrms / M.LAMP, 3)} A eficazes, ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A de pico.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "Potência em uma lâmpada",
  },
  {
    kicker: '8.3', title: "Fasores", sub: "uma senoide como número complexo",
    body: `
      <p class="lede">A fórmula de Euler, <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sen θ, faz de um cosseno a parte real de um número complexo girando (engenheiros escrevem <i>j</i> para √−1, já que <i>i</i> é a corrente):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>Toda tensão e corrente do circuito compartilha o fator <i>e<sup>jωt</sup></i>, então ele pode ser descartado. O que sobra, um número complexo que guarda amplitude e fase, é o <b>fasor</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>Somar senoides de uma mesma frequência vira somar números complexos. Tome 3 cos ω<i>t</i> + 4 sen ω<i>t</i>. Como fasores, 3∠0° + 4∠−90° = 3 − <i>j</i>4, cujo comprimento é √(3² + 4²) = ${g(M.abs(M.SUM))} e o ângulo ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>Na figura, as duas setas azuis se somam ponta com cauda e giram juntas; a sombra da soma vermelha é a onda vermelha. (Aqui ω = 1000 rad/s, então uma volta leva 2π ms.)</p>
      <p>Derivar multiplica por <i>j</i>ω, porque d/d<i>t</i> de <i>e<sup>jωt</sup></i> é <i>j</i>ω<i>e<sup>jωt</sup></i>: uma rotação de 90° e um esticamento por ω. Integrar divide por <i>j</i>ω. É isso que transforma as equações diferenciais de um circuito em álgebra.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "Dois fasores e sua soma",
  },
  {
    kicker: '8.4', title: "Impedância", sub: "Z = V/I",
    body: `
      <p class="lede">Escreva a lei de cada elemento com fasores. Um resistor: <b>V</b> = <i>R</i><b>I</b>. Um indutor: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> vira <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>. Um capacitor: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> vira <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>. Cada um é a lei de Ohm com uma <b>impedância</b> complexa <b>Z</b> = <b>V</b>/<b>I</b>, em ohms:</p>
      ${rows(['element', "<b>Z</b>", `a ${M.W} rad/s`, "<i>i</i> em relação a <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "em fase"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "atrasa 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "adianta 90°"]])}
      <p>A parte imaginária de uma impedância é sua <b>reatância</b> <i>X</i>. A reatância ω<i>L</i> de um indutor cresce com a frequência: em CC ele é um curto-circuito, em frequência muito alta um circuito aberto. A de um capacitor, 1/ω<i>C</i>, diminui com a frequência: aberto em CC, um curto em alta frequência. As duas concordam com as regras de CC do Capítulo 6.</p>
      <p>O gráfico mostra o indutor: sua corrente (vermelho) atinge o pico um quarto de ciclo depois de sua tensão (azul). Um mnemônico: <b>ELI the ICE man</b>. Em um indutor (L), a tensão (E) vem antes da corrente (I); em um capacitor (C), a corrente vem antes da tensão.</p>
      <p>As impedâncias se combinam exatamente como as resistências: em série se somam, em paralelo se somam seus inversos (as <b>admitâncias</b> <b>Y</b> = 1/<b>Z</b>).</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "Impedâncias no plano complexo",
  },
  {
    kicker: '8.5', title: "Análise de circuitos com fasores", sub: "métodos de CC, números complexos",
    body: `
      <p class="lede">Para resolver um circuito CA em regime permanente: transforme cada fonte em um fasor e cada elemento em uma impedância, resolva com qualquer método de CC (LKT, LKC, divisores, nodal, malhas, Thévenin) e depois transforme os fasores de volta em senoides.</p>
      <p>A figura alimenta ${PART.R} Ω e ${PART.L * 1e3} mH em série com <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V. A impedância do indutor é <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω, então</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>Dividir números complexos na forma polar divide os módulos e subtrai os ângulos. De volta ao tempo: <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A. A corrente está atrasada ${g(M.deg(M.THETA), 2)}° em relação à fonte.</p>
      <p>As tensões nos elementos: <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V e <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V. Seus picos somam ${g(M.abs(M.VR5) + M.abs(M.VL5))} V, mais que os ${M.VS} V da fonte, e mesmo assim a LKT vale: os picos ocorrem em instantes diferentes. Como setas, ponta com cauda, elas somam exatamente ${M.VS}∠0° (vermelho).</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "As tensões de um circuito RL em série como fasores",
  },
  {
    kicker: '8.6', title: "Potência CA", sub: "P, Q, S e o fator de potência",
    body: `
      <p class="lede">A potência instantânea na mesma carga RL é <i>p</i> = <i>vi</i>. Com a corrente atrasada, ela oscila entre ${g(M.P_AVG - M.S_APP)} W e ${g(M.P_AVG + M.S_APP)} W com o dobro da frequência da fonte. Ela fica <i>negativa</i> durante parte de cada ciclo: o indutor devolve energia armazenada à fonte.</p>
      <p>Sua média é a <b>potência média</b> (<b>real</b>), a parte que realiza trabalho e produz calor:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>em que θ, o ângulo entre a tensão e a corrente, é o ângulo da impedância da carga. Confira: tudo vai para o resistor, <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
      <p>Mais duas grandezas completam o <b>triângulo de potências</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["potência aparente <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["potência real <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["potência reativa <i>Q</i>", "<i>S</i> sen θ", g(M.Q), 'var'], ["fator de potência", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> mede a energia que vai e volta a cada ciclo sem ser usada. O <b>fator de potência</b> <i>P</i>/<i>S</i> = cos θ diz quanto da corrente realiza trabalho útil: aqui ${g(M.PF * 100, 0)}%. Um resistor puro tem fator de potência 1; um indutor ou capacitor puro, 0.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "Potência instantânea e o triângulo de potências",
  },
  {
    kicker: '8.7', title: "Correção do fator de potência", sub: "cancele a corrente reativa",
    body: `
      <p class="lede">A fonte precisa fornecer a corrente inteira, ${g(M.abs(M.I5))} A de pico, mas só parte dela realiza trabalho. O resto ainda aquece os fios e sobrecarrega os geradores, então as concessionárias cobram dos grandes consumidores (fábricas cheias de motores, que são indutivos) por um fator de potência ruim.</p>
      <p>A solução é um capacitor sobre a carga. A corrente de um capacitor está adiantada 90°, oposta à parte atrasada do indutor, então as duas se cancelam. Para cancelar <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>A figura o instala aos poucos. A corrente da carga não muda, ${pol(M.I5)} A (azul); o capacitor acrescenta ${pol(M.IC7)} A, direto para cima; a corrente da fonte (vermelho) é a soma, LKC com fasores. Com o capacitor totalmente instalado ela é ${pol(M.I7)} A: em fase com a tensão, um fator de potência 1.</p>
      ${rows(['', 'before', 'after'], [["corrente da fonte (pico)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["fator de potência", g(M.PF), '1'], ["potência real", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["potência aparente", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>A carga recebe os mesmos ${g(M.P_AVG)} W, e a fonte fornece ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% menos corrente. As perdas na fiação, que são proporcionais ao quadrado da corrente, caem ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "Um capacitor cancelando a corrente reativa",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "Um fasor: uma seta girando a ω. Sua parte real (azul) é a tensão agora.", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "A tensão da tomada em função do tempo.", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "Uma senoide: amplitude, frequência e fase.", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "A amplitude, do eixo ao pico, e o período, de pico a pico.", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "A potência em uma lâmpada de 144 Ω: sempre positiva, com pico duas vezes por ciclo.", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "A potência média: metade do pico, para uma senoide.", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "Dois fasores, somados ponta com cauda, e as ondas que eles representam.", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "A soma: um fasor, uma senoide.", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "A impedância de um resistor: real.", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "A impedância de um capacitor: imaginária negativa.", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "A impedância de um indutor: imaginária positiva.", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "A tensão e a corrente de um indutor: a corrente um quarto de ciclo atrás.", facts: () => [['phase', "i atrasa v em 90°"]] },
  anCircuit: { text: "Um circuito RL em série alimentado a 1000 rad/s.", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "As tensões do resistor e do indutor, em ângulo reto.", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "Sua soma fasorial: a tensão da fonte.", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "A potência instantânea, negativa durante parte de cada ciclo.", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "Sua média: a potência real.", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "O triângulo de potências: potência real na horizontal, reativa na vertical, aparente como hipotenusa.", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "A carga RL com um capacitor sobre ela.", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "A corrente do capacitor: 90° adiantada em relação à tensão.", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "A corrente da carga, a mesma com ou sem o capacitor.", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "A corrente que a fonte fornece: carga mais capacitor.", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};

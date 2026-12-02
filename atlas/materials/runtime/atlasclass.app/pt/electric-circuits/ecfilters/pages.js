// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Resposta em frequência", sub: "filtros, diagramas de Bode e ressonância",
    body: `
      <p class="lede">A impedância de um indutor cresce com a frequência e a de um capacitor diminui, então um circuito que os contém trata frequências diferentes de maneiras diferentes. Isso é um <b>filtro</b>: ele deixa passar algumas frequências e bloqueia outras.</p>
      <p>A figura aplica uma senoide de 1 V a um resistor e um capacitor e varre sua frequência ao longo de duas décadas, de um décimo de ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s até dez vezes esse valor. Em baixas frequências a saída (vermelho) acompanha a entrada; em altas, ela diminui e fica atrasada. O gráfico da direita é toda a história do filtro: seu ganho em cada frequência.</p>
      <p>Filtros estão por toda parte: os controles de tom de um alto-falante, o divisor de frequências que manda os graves para o woofer, o sintonizador que escolhe uma estação, o filtro antialiasing na frente de todo conversor analógico-digital. O capítulo trata de:</p>
      <ul class="rules">
        <li>a <b>função de transferência</b> e a <b>frequência de corte</b>;</li>
        <li>os <b>decibéis</b> e o <b>diagrama de Bode</b>;</li>
        <li>filtros RC <b>passa-baixas</b> e <b>passa-altas</b>;</li>
        <li>a <b>ressonância</b> em série, a <b>largura de banda</b> e o <b>fator de qualidade</b>, e os filtros <b>passa-faixa</b> e <b>rejeita-faixa</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "Um filtro passa-baixas varrido em frequência",
  },
  {
    kicker: '9.1', title: "A função de transferência", sub: "H(jω) = V_saída/V_entrada",
    body: `
      <p class="lede">A <b>função de transferência</b> de um filtro é a razão entre o fasor de saída e o fasor de entrada, como função da frequência. Seu módulo é o ganho; seu ângulo é a defasagem.</p>
      <p>Para o circuito RC, com a saída sobre o capacitor, a regra do divisor de tensão com impedâncias dá</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>com a <b>frequência de corte</b></p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>O módulo, |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²), vale 1 em CC, onde o capacitor é um circuito aberto, e cai para 0 conforme o capacitor põe a saída em curto. As baixas frequências passam: um <b>filtro passa-baixas</b>.</p>
      <p>Em ω = ω<sub><i>c</i></sub>, |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}. Como a potência é proporcional ao quadrado da tensão, metade da potência passa: ω<sub><i>c</i></sub> também é chamada de <b>frequência de meia potência</b>, o limite convencional da banda passante.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "Um filtro passa-baixas RC e seu ganho",
  },
  {
    kicker: '9.2', title: "Decibéis e diagramas de Bode", sub: "−20 dB por década",
    body: `
      <p class="lede">Os ganhos abrangem muitas potências de dez, então os engenheiros os traçam em escalas logarítmicas. O ganho em <b>decibéis</b> é</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p>Um <b>diagrama de Bode</b> traça o ganho em dB, e a fase, contra a frequência em escala logarítmica, cada passo do eixo sendo uma <b>década</b> (um fator de 10). Ganhos que se multiplicam em uma cadeia de estágios simplesmente se somam em dB.</p>
      <p>Em um diagrama de Bode, o filtro passa-baixas é quase duas retas (azul). Bem abaixo de ω<sub><i>c</i></sub>, |<i>H</i>| ≈ 1: 0 dB. Bem acima, |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω: cada década de frequência divide o ganho por 10, uma queda de <b>20 dB por década</b>. As retas se encontram em ω<sub><i>c</i></sub>, onde a curva verdadeira fica ${g(-M.dB(M.lpMag(1)), 2)} dB abaixo delas: o <b>ponto de −3 dB</b>.</p>
      <p>A fase cai de 0° a −90°, passando por −45° em ω<sub><i>c</i></sub>. Esboçar a partir das assíntotas é como os engenheiros leem a resposta de um circuito num relance; um filtro com <i>n</i> capacitores e indutores pode cair até 20<i>n</i> dB por década.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "O diagrama de Bode do filtro passa-baixas",
  },
  {
    kicker: '9.3', title: "O filtro passa-altas", sub: "troque R e C",
    body: `
      <p class="lede">Troque o resistor e o capacitor para que a saída seja tomada sobre o resistor. Agora o capacitor bloqueia as baixas frequências e deixa passar as altas:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>A frequência de corte é a mesma, ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s. Abaixo dela o ganho sobe <b>+20 dB por década</b>; acima, o ganho é 0 dB. O diagrama de Bode é a imagem espelhada do passa-baixas em torno de ω<sub><i>c</i></sub>, e a fase vai de +90° até 0°, passando por +45° em ω<sub><i>c</i></sub>.</p>
      <p>Em cada frequência, as duas saídas são as duas partes de um mesmo divisor de tensão, então seus fasores se somam à entrada. Seus módulos não se somam simplesmente, mas suas potências sim: |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["passa-baixas (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["passa-altas (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>Um filtro passa-altas de alguns hertz é o <b>capacitor de acoplamento</b> entre estágios de amplificador: ele impede que o nível CC de um estágio perturbe o seguinte, enquanto deixa passar o sinal.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "Um filtro passa-altas RC",
  },
  {
    kicker: '9.4', title: "Ressonância em série", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">Em um circuito RLC em série, a impedância é</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>A reatância do indutor cresce com ω e a do capacitor diminui. Em uma frequência elas são iguais e se cancelam, deixando <i>Z</i> = <i>R</i>, seu menor valor. Isso é a <b>ressonância</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) O mesmo ω₀ definiu as oscilações do Capítulo 7: um circuito responde com mais força na frequência em que oscila naturalmente.</p>
      <p>Alimentado com ${RLC.V} V de pico, a corrente atinge o máximo na ressonância, <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A, e está em fase com a fonte. Fora da ressonância a reatância volta e a corrente cai: em 0.5ω₀ ela é ${g(M.iPk(RLC.R, 0.5), 3)} A.</p>
      <p>Na ressonância, a tensão no capacitor é <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V de pico, ${g(M.Q)} vezes os ${RLC.V} V da fonte. A do indutor é igual e oposta, então elas se cancelam na malha. Circuitos ressonantes ampliam a tensão, o que é útil em um rádio e perigoso em um sistema de potência.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "A corrente atingindo o pico na ressonância",
  },
  {
    kicker: '9.5', title: "Largura de banda e Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">Tome a saída sobre o resistor: <i>H</i> = <i>R</i>/<i>Z</i>, que vale 1 em ω₀ e cai dos dois lados. Isso é um <b>filtro passa-faixa</b>. O quanto sua faixa é estreita depende de <i>R</i>.</p>
      <p>As <b>frequências de meia potência</b> ω<sub>1</sub> e ω<sub>2</sub>, onde |<i>H</i>| = 1/√2, marcam as bordas. A diferença entre elas é a <b>largura de banda</b>, e a razão entre ω₀ e ela é o <b>fator de qualidade</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>Menos resistência, <i>Q</i> maior, pico mais agudo. Para um <i>Q</i> alto, a faixa fica quase centrada em ω₀: ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. Exatamente, ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), a média geométrica.</p>
      <p><i>Q</i> é o mesmo número visto de três maneiras: a agudez do pico; a ampliação de tensão na ressonância (os ${g(M.VC_RES)} V do capacitor são <i>Q</i> = ${g(M.Q)} vezes os da fonte); e, do Capítulo 7, a lentidão com que a oscilação livre se extingue. Um rádio AM precisa de um <i>Q</i> alto o bastante para deixar passar o canal de 10 kHz de uma estação e rejeitar as vizinhas; cristais de quartzo chegam a <i>Q</i> na casa das dezenas de milhares.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "Duas respostas passa-faixa, Q = 5 e Q = 1",
  },
  {
    kicker: '9.6', title: "Filtros rejeita-faixa", sub: "um entalhe em ω₀",
    body: `
      <p class="lede">Tome a saída sobre o indutor e o capacitor juntos. Na ressonância, suas impedâncias se cancelam, eles agem como um curto e a saída é zero. Longe de ω₀, a reatância combinada deles é grande e a maior parte da entrada aparece sobre eles. Isso é um <b>filtro rejeita-faixa</b> ou <b>filtro notch</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>As saídas passa-faixa e rejeita-faixa são as duas partes de um mesmo divisor, então seus fasores se somam à entrada: <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. O filtro notch tem o mesmo ω₀, a mesma largura de banda e o mesmo <i>Q</i> que o passa-faixa: aqui ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}.</p>
      <p>Filtros notch removem uma frequência indesejada e deixam o resto: o zumbido de 60 Hz que as linhas de energia induzem em equipamentos de ECG e de áudio, ou uma estação interferente forte.</p>
      ${rows(['filter', 'passes', "saída sobre", "em ω₀"], [["passa-baixas (RC)", "abaixo de ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["passa-altas (RC)", "acima de ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["passa-faixa (RLC)", "perto de ω₀", "<i>R</i>", "|<i>H</i>| = 1"], ["rejeita-faixa (RLC)", "longe de ω₀", "<i>L</i> e <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>Esses filtros passivos só podem perder sinal. Acrescente um amp op (Capítulo 5) e as mesmas ideias produzem <b>filtros ativos</b>, com ganho e inclinações mais íngremes, assunto de um curso de eletrônica ou de sinais e sistemas.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "Um filtro notch",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "Entrada (azul) e saída (vermelho) do filtro passa-baixas na frequência atual.", facts: lpFacts },
  opBode: { text: "O ganho do filtro em cada frequência, em decibéis.", facts: lpFacts },
  tfCircuit: { text: "Um filtro passa-baixas RC: R em série, C sobre a saída.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "A frequência de corte: o ganho é 1/√2, meia potência.", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "O ganho em função da frequência, em eixos comuns.", facts: lpFacts },
  bdAsymptotes: { text: "A aproximação por retas: plano, depois −20 dB por década.", facts: () => [['slope', "−20 dB/década"]] },
  bdMag: { text: "O módulo em decibéis em um eixo de frequência logarítmico.", facts: lpFacts },
  bdPhase: { text: "A fase: de 0° a −90°.", facts: lpFacts },
  hpCircuit: { text: "Um filtro passa-altas RC: C em série, R sobre a saída.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "A resposta passa-baixas das mesmas peças.", facts: () => [] },
  hpCurve: { text: "A resposta passa-altas.", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "Um circuito RLC em série, saída sobre R.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "A corrente em função da frequência: um pico na ressonância.", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω: Q = 1, uma resposta larga.", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "O nível de meia potência, 1/√2.", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω: Q = 5, uma resposta aguda. As frequências de corte estão marcadas.", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "Um filtro notch: a saída sobre L e C.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "A resposta passa-faixa do mesmo circuito.", facts: () => [] },
  bsCurve: { text: "O notch: a saída desaparece em ω₀.", facts: rsFacts(M.bsMag) },
};

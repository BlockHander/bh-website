// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Circuitos de segunda ordem", sub: "circuitos RLC, amortecimento e oscilação",
    body: `
      <p class="lede">Coloque um capacitor e um indutor em um mesmo circuito e acontece algo novo. A energia pode passar de um para o outro e voltar, do campo elétrico do capacitor para o campo magnético do indutor e de novo, de modo que o circuito pode <b>oscilar</b>.</p>
      <p>Na figura, um capacitor de ${Cu} µF carregado a ${M.V0} V é ligado a um resistor de ${M.R_UNDER} Ω e um indutor de ${Lm} mH em série. A tensão não apenas decai como em um circuito RC: ela passa de zero, volta e oscila até se extinguir, cerca de ${g(M.F_D, 2)} ciclos por milissegundo.</p>
      <p>Dois elementos que armazenam energia dão uma equação diferencial de segunda ordem: um <b>circuito de segunda ordem</b>. O capítulo trata de:</p>
      <ul class="rules">
        <li>a <b>equação característica</b> do circuito RLC em série e suas duas raízes;</li>
        <li>os três tipos de resposta: <b>superamortecida</b>, <b>criticamente amortecida</b> e <b>subamortecida</b>;</li>
        <li>a <b>resposta ao degrau</b> e a ultrapassagem (overshoot);</li>
        <li>a energia passando entre o capacitor e o indutor.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Um circuito RLC série oscilando",
  },
  {
    kicker: '7.1', title: "A equação característica", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">Em um circuito RLC série, uma mesma corrente <i>i</i> percorre todos os elementos. A LKT na malha, com <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> para a tensão <i>v</i> do capacitor:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>Tente <i>v</i> = <i>Ae<sup>st</sup></i>, como em qualquer equação linear com coeficientes constantes. Cada derivada traz um fator <i>s</i>, e, ao dividir tudo, sobra a <b>equação característica</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> é o <b>coeficiente de amortecimento</b> e <b>ω₀</b> a <b>frequência de ressonância</b>, ambos em s⁻¹ (rad/s). Com ${Lm} mH e ${Cu} µF, ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s, seja qual for <i>R</i>.</p>
      <p>A figura traça as duas raízes no <b>plano s</b> enquanto <i>R</i> varia de 0 a ${M.R_MAX} Ω. Enquanto α &lt; ω₀, a raiz quadrada é imaginária e as raízes formam um par complexo sobre uma circunferência de raio ω₀. Em α = ω₀ elas se encontram no eixo real; depois, separam-se ao longo dele. A posição delas decide tudo:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "duas reais", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["criticamente amortecido", "α = ω₀", "uma real, repetida", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "par complexo", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>A resistência que separa os casos é <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "As raízes no plano s enquanto R varia",
  },
  {
    kicker: '7.2', title: "Superamortecido", sub: "duas raízes reais",
    body: `
      <p class="lede">Com <i>R</i> = ${M.R_OVER} Ω, α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹, maior que ω₀. As raízes são reais:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>logo <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹ e <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹. A resposta é a soma de duas exponenciais decrescentes:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>Duas incógnitas pedem duas condições iniciais. A tensão do capacitor não pode saltar, então <i>v</i>(0) = ${M.V0} V. A corrente do indutor também não pode saltar, e era zero, então <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>o que dá <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V e <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V. O termo rápido some em uma fração de milissegundo; o lento, com constante de tempo 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms, determina quanto tempo leva. A tensão cai até zero sem cruzá-lo. Mais resistência aproxima <i>s</i><sub>1</sub> de zero e deixa a resposta ainda mais lenta.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "Uma resposta superamortecida",
  },
  {
    kicker: '7.3', title: "Criticamente amortecido", sub: "uma raiz repetida",
    body: `
      <p class="lede">Com <i>R</i> = ${g(M.R_CRIT)} Ω exatos, α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ e a raiz quadrada se anula: as duas raízes valem −α. Duas cópias da mesma exponencial não são duas soluções independentes, e a segunda passa a ser <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>De <i>v</i>(0) = ${M.V0} V, obtém-se <i>B</i><sub>1</sub> = ${M.V0} V. De d<i>v</i>/d<i>t</i>(0) = 0, <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0, então <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s.</p>
      <p>Esta é a volta mais rápida da tensão a zero sem ultrapassá-lo: com menos resistência ela cruzaria o zero; com mais, seria superamortecida e mais lenta. A corrente atinge o pico de ${g(ipk(M.R_CRIT), 1)} mA em <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms.</p>
      <p>Projetistas buscam um amortecimento próximo do crítico sempre que o sobressinal prejudica, mas a rapidez importa: um ponteiro de medidor que deve se estabilizar sem oscilar, a suspensão de um carro (um sistema mecânico de segunda ordem), a cabeça de um disco rígido que se move entre trilhas.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "Uma resposta criticamente amortecida",
  },
  {
    kicker: '7.4', title: "Subamortecido", sub: "oscilação",
    body: `
      <p class="lede">Com <i>R</i> = ${M.R_UNDER} Ω, α = ${g(UN.a * 1000)} s⁻¹ é menor que ω₀, e as raízes são complexas:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>Pela fórmula de Euler, <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> se combinam em cossenos e senos. A resposta é uma senoide na <b>frequência amortecida</b> ω<sub><i>d</i></sub>, dentro de um envelope decrescente:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>A partir das condições iniciais, <i>B</i><sub>1</sub> = ${M.V0} V e <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V. A tensão oscila com período 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms (${g(M.F_D * 1000, 0)} Hz), enquanto o envelope (azul) diminui como <i>e</i><sup>−α<i>t</i></sup>, por um fator <i>e</i> a cada ${g(1 / UN.a, 3)} ms.</p>
      <p>Quando <i>R</i> → 0, α → 0: a oscilação nunca morre e ω<sub><i>d</i></sub> → ω₀. Um circuito LC ideal oscila para sempre em ω₀, o princípio de todo sintonizador de rádio.</p>
      ${rows(["<i>R</i>", 'type', "raízes (s⁻¹)", "pico de |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "Uma resposta subamortecida",
  },
  {
    kicker: '7.5', title: "A resposta ao degrau", sub: "valor final mais resposta natural",
    body: `
      <p class="lede">Em <i>t</i> = 0, uma fonte de ${M.VS} V é ligada ao circuito RLC série (<i>R</i> = ${M.R_UNDER} Ω) com o capacitor descarregado e sem corrente.</p>
      <p>A resposta é o <b>valor final</b> mais uma resposta natural dos mesmos três tipos:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Em corrente contínua estacionária, o capacitor é um circuito aberto e o indutor um curto, então não circula corrente e <i>v</i>(∞) = ${M.VS} V. As condições iniciais são <i>v</i>(0) = 0 e d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0, o que dá <i>B</i><sub>1</sub> = −${M.VS} V e <i>B</i><sub>2</sub> = −${g(UN.B2)} V.</p>
      <p>A tensão tem <b>sobressinal</b>. O primeiro pico ocorre meia oscilação após o fechamento da chave, em π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms, com valor</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>um sobressinal de ${g(M.OVERSHOOT * 100, 1)}%. O capacitor chega a guardar, por um instante, mais que a tensão da fonte: o indutor, percorrido por corrente, continua empurrando carga para ele depois que atinge ${M.VS} V.</p>
      <p>Sobressinal e oscilação em um degrau são o que se vê em um osciloscópio quando uma borda digital rápida percorre uma trilha longa: a indutância e a capacitância da trilha formam um circuito RLC subamortecido.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "A resposta ao degrau com sobressinal",
  },
  {
    kicker: '7.6', title: "Energia indo e vindo", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">A oscilação é energia em movimento. Volte ao circuito subamortecido de 7.4: o capacitor começa com ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ e o indutor, sem nada.</p>
      <p>Conforme o capacitor se descarrega, a corrente cresce no indutor e a energia passa para o campo magnético dele (vermelho). Quando a tensão do capacitor passa por zero, toda a energia que resta está no indutor; a corrente continua a fluir e carrega o capacitor no sentido oposto (azul). Duas vezes por oscilação, a energia faz a viagem de ida e volta.</p>
      <p>A cada viagem o resistor retira sua parte, ${tex.inline(String.raw`\int i^2R\,dt`)}, então o total (preto) só diminui. Ele cai mais rápido quando a corrente é máxima e fica estável onde a corrente é zero.</p>
      <p>A qualidade de um ressonador costuma ser dita pelo número de oscilações que ele faz antes de a energia acabar. Essa razão, o <b>fator de qualidade <i>Q</i></b>, volta no Capítulo 9, onde determina com que nitidez um circuito sintonizado separa uma frequência entre muitas.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "massa <i>m</i>", "indutância <i>L</i>"], ['spring', "rigidez <i>k</i>", "1/<i>C</i>"], ['friction', "amortecimento <i>b</i>", "resistência <i>R</i>"], ["frequência natural", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>A tabela traz a mesma equação duas vezes: uma massa em uma mola com atrito é um circuito RLC série.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "Energia no capacitor e no indutor",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `Um capacitor carregado de ${Cu} µF, ${R} Ω e ${Lm} mH em série.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "As outras duas resistências, para comparação.", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "A tensão do capacitor, oscilando até se extinguir.")),
  rtCircuit: { text: "O circuito RLC série, com a resistência variando.", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "O caminho das raízes: ao redor de uma circunferência de raio ω₀ enquanto subamortecido, depois ao longo do eixo real.", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["R crítica", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "As duas raízes para o R atual.", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "Superamortecido: um retorno lento a zero, sem cruzá-lo.")),
  ...pre('cr', nat(M.R_CRIT, "Criticamente amortecido: o retorno mais rápido sem sobressinal.")),
  ...pre('un', nat(M.R_UNDER, "Subamortecido: uma senoide amortecida.")),
  unEnvelope: { text: "O envelope e^(−αt) dentro do qual a oscilação se encaixa.", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "Uma fonte ligada ao circuito RLC série.", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "Onde a tensão termina: a tensão da fonte.", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "A resposta ao degrau: um sobressinal e depois oscilações que se extinguem até o valor final.", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "Energia no campo elétrico do capacitor.", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "Energia no campo magnético do indutor.", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "O total: só diminui, pois o resistor transforma energia em calor.", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["calor até agora", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
